import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalIntro, LEGAL_UPDATED } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Cookies | SAS JIREH',
  description: 'Les cookies et traceurs utilisés sur le site SAS JIREH.',
  alternates: { canonical: '/cookies' },
};

export default function Page() {
  return <article>
    <LegalIntro eyebrow="INFORMATIONS LÉGALES" title="Cookies et traceurs" updated={LEGAL_UPDATED}/>

    <p>Un cookie est un petit fichier déposé sur votre appareil lors de la visite d’un site. Le site SAS JIREH n’utilise <strong>aucun cookie publicitaire ni de mesure d’audience</strong>. Il n’utilise que des cookies et un stockage local strictement nécessaires à son fonctionnement ; conformément aux recommandations de la CNIL, ils ne nécessitent pas votre consentement, c’est pourquoi aucun bandeau de cookies ne s’affiche.</p>

    <h2>Liste des traceurs utilisés</h2>
    <table className="legal-table">
      <thead><tr><th>Nom</th><th>Finalité</th><th>Durée</th></tr></thead>
      <tbody>
        <tr><td>booking_request</td><td>Retrouver le statut de votre réservation après le paiement, sur la page de confirmation</td><td>24 heures</td></tr>
        <tr><td>Cookies de session Supabase (sb-…)</td><td>Maintenir la connexion à l’espace d’administration ; déposés uniquement pour les administrateurs connectés</td><td>Durée de la session</td></tr>
        <tr><td>Préférence d’affichage (stockage local)</td><td>Mémoriser votre choix d’affichage en cartes ou en liste du catalogue</td><td>Jusqu’à effacement par votre navigateur</td></tr>
      </tbody>
    </table>

    <h2>Paiement</h2>
    <p>Lors du paiement, vous êtes redirigé vers la page sécurisée de Stripe, qui peut déposer ses propres cookies nécessaires à la sécurité de la transaction et à la prévention de la fraude. Ils sont régis par la politique de confidentialité de Stripe.</p>

    <h2>Gérer les cookies</h2>
    <p>Vous pouvez supprimer ou bloquer les cookies depuis les réglages de votre navigateur. Le blocage des cookies nécessaires peut empêcher le suivi de votre réservation ou la connexion à l’espace d’administration.</p>
    <p>Si des outils de mesure d’audience ou de publicité étaient ajoutés à l’avenir, votre consentement serait recueilli au préalable et cette page serait mise à jour.</p>
    <p>Pour en savoir plus sur vos données, consultez la <Link href="/confidentialite">politique de confidentialité</Link>.</p>
  </article>;
}
