import type { Metadata } from "next";

export const metadata: Metadata = { title: "Politique de confidentialité de Hidaya" };

export default function HidayaPrivacyPage() {
  return (
    <article className="space-y-6 leading-relaxed">
      <h1 className="text-4xl font-bold">Politique de confidentialité</h1>
      <p>Cette politique décrit le traitement des données dans l’application iPhone Hidaya, éditée par Hypernovation.</p>
      <section>
        <h2 className="text-xl font-semibold">Données sur ton iPhone</h2>
        <p>Hidaya fonctionne sans compte. L’application conserve sur ton appareil tes préférences, ta ville sélectionnée, ta progression et tes favoris pour les retrouver entre deux utilisations. Hidaya ne les envoie pas à un serveur de l’éditeur et ne les utilise pas pour le suivi publicitaire.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Localisation et recherche de ville</h2>
        <p>Si tu choisis d’utiliser ta position et l’autorises dans iOS, Hidaya la demande ponctuellement pour identifier ta ville. La conversion de la position en ville et la recherche d’autres villes utilisent les services de géocodage d’Apple, qui peuvent traiter la position ou le texte de la recherche. Les horaires sont calculés sur l’iPhone. Tu peux choisir une ville manuellement et modifier l’autorisation dans les réglages iOS.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Conservation et choix</h2>
        <p>Les données locales restent sur ton iPhone jusqu’à leur suppression dans l’application lorsque cette option existe, ou jusqu’à la suppression de l’application et de ses données. Les réglages de sauvegarde Apple peuvent conserver une copie. Si tu contactes l’assistance, l’éditeur utilise ton adresse et le contenu du message pour répondre et les conserve le temps nécessaire au traitement de ta demande.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Contact</h2>
        <p>Pour toute question de confidentialité ou demande concernant tes données, écris à <a className="break-all text-[#1e603d] underline" href="mailto:hypernovationtech@gmail.com?subject=Confidentialit%C3%A9%20Hidaya">hypernovationtech@gmail.com</a>.</p>
      </section>
    </article>
  );
}
