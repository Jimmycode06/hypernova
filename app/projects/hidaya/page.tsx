import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hidaya — Apprendre l’islam à son rythme",
  description: "Leçons courtes, exercices interactifs, Coran, duas et horaires de prière dans une application iPhone.",
};

const features = [
  ["Apprendre", "Suis un parcours de leçons et d’exercices en français, à ton rythme."],
  ["Lire et mémoriser", "Retrouve les 114 sourates du Coran et des duas du quotidien."],
  ["Prière", "Consulte les horaires calculés pour une ville choisie ou trouvée avec ta localisation."],
];

export default function HidayaPage() {
  return (
    <>
      <header className="grid items-center gap-8 rounded-3xl border border-[#e9dfc9] bg-white p-7 sm:grid-cols-[1fr_180px] sm:p-10">
        <div>
          <p className="mb-2 text-sm font-semibold text-[#1e603d]">Hidaya · Pour iPhone</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Apprendre l’islam à son rythme</h1>
          <p className="mt-4 leading-relaxed text-[#6e5b45]">Des leçons courtes et des exercices pour comprendre les bases et les retrouver dans ta pratique quotidienne.</p>
          <Link href="/projects/hidaya/support" className="mt-6 inline-block rounded-xl bg-[#1e603d] px-5 py-3 font-semibold text-white">Assistance Hidaya</Link>
        </div>
        <Image src="/projects/hidaya/icon.png" alt="" width={180} height={180} className="rounded-3xl border border-[#e9dfc9]" priority />
      </header>
      <section aria-label="Fonctionnalités" className="mt-6 grid gap-3 sm:grid-cols-3">
        {features.map(([title, detail]) => (
          <article key={title} className="rounded-2xl border border-[#e9dfc9] bg-white p-5">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6e5b45]">{detail}</p>
          </article>
        ))}
      </section>
    </>
  );
}
