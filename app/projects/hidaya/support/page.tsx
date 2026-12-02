import type { Metadata } from "next";

export const metadata: Metadata = { title: "Assistance Hidaya" };

export default function HidayaSupportPage() {
  return (
    <article className="space-y-6 leading-relaxed">
      <h1 className="text-4xl font-bold">Assistance Hidaya</h1>
      <p>Pour signaler un problème ou poser une question, écris à <a className="break-all text-[#1e603d] underline" href="mailto:hypernovationtech@gmail.com?subject=Assistance%20Hidaya">hypernovationtech@gmail.com</a>. Indique ton modèle d’iPhone, ta version d’iOS et ce que tu faisais à l’écran.</p>
      <section>
        <h2 className="text-xl font-semibold">Horaires de prière</h2>
        <p>Dans l’onglet Prière, tu peux choisir une ville manuellement ou demander à l’app de la trouver. Si les horaires diffèrent de ceux de ta mosquée, vérifie la ville et la méthode de calcul sélectionnées.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Progression et favoris</h2>
        <p>Ta progression et tes favoris sont enregistrés sur ton iPhone. Supprimer l’application peut effacer ces données.</p>
      </section>
    </article>
  );
}
