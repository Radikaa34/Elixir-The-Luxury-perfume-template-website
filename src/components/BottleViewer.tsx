"use client";
import { Suspense, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { Product } from "@/lib/products";

const liquid: Record<Product["id"], string> = { noir: "#1d1210", rouge: "#8d0f2a", amber: "#c97a14", oud: "#6e2606", iris: "#5b3f9e", pluie: "#2f8a94" };
const glass: Record<Product["id"], string> = { noir: "#4a403d", rouge: "#ffd9dd", amber: "#fff1d6", oud: "#f0d8c4", iris: "#ece4ff", pluie: "#e4fbff" };

function Model({ id }: { id: Product["id"] }) {
  const { scene } = useGLTF(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/models/${id}.glb`, false, false);
  const { model, materials } = useMemo(() => {
    const model = scene.clone(true);
    const made = {
      shell: new THREE.MeshPhysicalMaterial({ color: glass[id], roughness: 0.03, metalness: 0, transparent: true, opacity: id === "noir" ? 0.5 : 0.24, clearcoat: 1, depthWrite: false }),
      liq: new THREE.MeshPhysicalMaterial({ color: liquid[id], roughness: 0.12, clearcoat: 1, emissive: liquid[id], emissiveIntensity: id === "noir" ? 0.1 : 0.35 }),
      gold: new THREE.MeshStandardMaterial({ color: "#d9b676", metalness: 1, roughness: 0.24 }),
      lac: new THREE.MeshPhysicalMaterial({ color: "#0c0a0a", roughness: 0.15, clearcoat: 1 }),
    };
    model.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const name = (o.material as THREE.Material).name.split(".")[0];
      if (name === "glass") { o.material = made.shell; o.renderOrder = 2; }
      else if (name === "liq") o.material = made.liq;
      else if (name === "lac") o.material = made.lac;
      else if (name === "tube") o.visible = false;
      else o.material = made.gold;
    });
    return { model, materials: Object.values(made) };
  }, [scene, id]);

  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);
  return <Center><primitive object={model} /></Center>;
}

export default function BottleViewer({ id }: { id: Product["id"] }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.25, 6.4], fov: 30 }} aria-label="Interactive 3D bottle. Drag to rotate.">
      <Suspense fallback={null}>
        <Model id={id} />
        <Environment resolution={256}>
          <Lightformer intensity={4} color="#ffe2b4" position={[-3, 1, 2]} scale={[0.6, 5, 1]} />
          <Lightformer intensity={3} color="#ff7a74" position={[3, 0.5, 1]} scale={[0.4, 5, 1]} />
          <Lightformer intensity={2} color="#fff0d8" position={[0, 4, 2]} scale={[4, 1, 1]} />
          <Lightformer intensity={1.4} color="#ffb35c" position={[0, 0, -4]} scale={[3, 3, 1]} />
          <Lightformer intensity={0.7} color="#c6a46a" position={[0, -1, 5]} scale={[6, 1, 1]} />
        </Environment>
      </Suspense>
      <directionalLight position={[-2, 3, 4]} intensity={1.2} color="#ffdfae" />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate={!reduce} autoRotateSpeed={1.6} minPolarAngle={1.1} maxPolarAngle={1.75} />
    </Canvas>
  );
}
