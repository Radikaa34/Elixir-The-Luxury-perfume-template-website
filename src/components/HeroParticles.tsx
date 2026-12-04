"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

// seeded so layout is stable between renders
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

function Droplets({ compact }: { compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { width, height } = useThree((s) => s.viewport);
  const drops = useMemo(() => {
    const r = rng(41);
    return Array.from({ length: compact ? 8 : 20 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return { x: side * (0.13 + r() * 0.24), y: r() * 0.85 - 0.38, z: r() * 1.6 - 0.8, s: 0.01 + r() ** 2.4 * 0.06, p: r() * 6.28, v: 0.25 + r() * 0.4 };
    });
  }, [compact]);

  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.children.forEach((m, i) => {
      const d = drops[i];
      const spread = compact ? 1.15 : 1;
      m.position.set(d.x * width * spread, d.y * height + Math.sin(t * d.v + d.p) * 0.09, d.z);
      m.scale.set(d.s, d.s * (1.18 + Math.sin(t * 1.7 + d.p) * 0.1), d.s);
    });
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.08, 0.04);
  });

  return (
    <group ref={group}>
      {drops.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhysicalMaterial color="#ffd08a" emissive="#7a3008" emissiveIntensity={0.55} metalness={0.45} roughness={0.03} clearcoat={1} envMapIntensity={2.2} transparent opacity={0.68} />
        </mesh>
      ))}
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const r = rng(7);
    return Float32Array.from({ length: count * 3 }, (_, i) => (r() - 0.5) * [11, 7, 3][i % 3]);
  }, [count]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.07) * 0.2;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.18) * 0.15;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e9c583" size={0.018} transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export default function HeroParticles() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [compact] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && window.scrollY < window.innerHeight));
    io.observe(host.current!);
    // the hero is pinned underneath later sections, so also stop on scroll position
    const onScroll = () => setVisible(window.scrollY < window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div ref={host} className="size-full">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, compact ? 1.25 : 1.6]} camera={{ position: [0, 0, 6], fov: 40 }} gl={{ alpha: true, antialias: !compact }} eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client">
        <Droplets compact={compact} />
        <Dust count={compact ? 90 : 320} />
        <Environment resolution={64}>
          <Lightformer intensity={7} color="#ffe0ae" position={[-4, 3, 2]} scale={[2, 2, 1]} />
          <Lightformer intensity={4} color="#c3243c" position={[4, -1, 1]} scale={[1, 5, 1]} />
          <Lightformer intensity={1.5} color="#c6a46a" position={[0, -4, 3]} scale={[6, 1, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
