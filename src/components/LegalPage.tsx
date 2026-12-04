import Link from "next/link";

export default function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="font-serif text-2xl tracking-[0.42em]">ÉLIXIR</Link>
      <h1 className="mt-16 font-serif text-5xl font-light">{title}</h1>
      <p className="mt-5 border border-gold/40 p-4 text-sm text-gold">Sample text for this preview. Replace it with wording reviewed by a legal adviser before launch.</p>
      {sections.map(([h, p]) => (
        <section key={h} className="mt-10">
          <h2 className="font-serif text-2xl">{h}</h2>
          <p className="mt-3 leading-loose text-ivory/70">{p}</p>
        </section>
      ))}
      <Link href="/" className="mt-14 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[0.3em]">Return home</Link>
    </main>
  );
}
