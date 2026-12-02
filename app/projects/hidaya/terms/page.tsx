import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conditions d’utilisation de Hidaya" };

export default function HidayaTermsPage() {
  return (
    <article className="space-y-6 leading-relaxed">
      <h1 className="text-4xl font-bold">Conditions d’utilisation</h1>
      <p>Hidaya est une application iPhone d’apprentissage de l’islam éditée par Hypernovation.</p>
      <section>
        <h2 className="text-xl font-semibold">Licence</h2>
        <p>L’application téléchargée via l’App Store est soumise au <a className="text-[#1e603d] underline" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">contrat de licence standard d’Apple</a>.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Contenu pédagogique et horaires</h2>
        <p>Les leçons sont des introductions pédagogiques. Les références et les crédits des contenus sont accessibles dans l’application. Les horaires de prière sont calculés à partir de la ville et de la méthode sélectionnées et peuvent différer des horaires de ta mosquée.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Questions et assistance</h2>
        <p>Pour signaler une erreur ou poser une question, écris à <a className="break-all text-[#1e603d] underline" href="mailto:hypernovationtech@gmail.com?subject=Assistance%20Hidaya">hypernovationtech@gmail.com</a>.</p>
      </section>
    </article>
  );
}
