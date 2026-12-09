import type { Metadata } from 'next';
import Link from 'next/link';
import { Todo, LegalIntro, LEGAL_UPDATED, CONTACT_EMAIL } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Politique de confidentialité | SAS JIREH',
  description: 'Comment SAS JIREH collecte, utilise et protège vos données personnelles.',
  alternates: { canonical: '/confidentialite' },
};

export default function Page() {
  return <article>
    <LegalIntro eyebrow="INFORMATIONS LÉGALES" title="Politique de confidentialité" updated={LEGAL_UPDATED}/>

    <p>Cette politique explique quelles données personnelles SAS JIREH traite lorsque vous utilisez le site et réservez un logement, pourquoi, pendant combien de temps, et comment exercer vos droits, conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.</p>

    <h2>Responsable du traitement</h2>
    <p>JIREH (SAS JIREH), SAS au capital de 300 €, RCS Cayenne 924 795 966, 10 allée de la Résidence du Maroni, 97320 Saint-Laurent-du-Maroni. Contact pour toute question relative à vos données : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

    <h2>Données collectées</h2>
    <ul>
      <li><strong>Lors d’une réservation :</strong> nom et prénom, adresse e-mail, téléphone, logement, dates de séjour, nombre de voyageurs, montants payés et restant dus.</li>
      <li><strong>Paiement :</strong> le paiement est traité par Stripe. SAS JIREH reçoit uniquement les références de la transaction et son statut, jamais le numéro complet de votre carte.</li>
      <li><strong>Lorsque vous nous écrivez :</strong> les informations contenues dans votre message.</li>
      <li><strong>Navigation :</strong> aucune mesure d’audience ni publicité n’est utilisée. Seuls des cookies strictement nécessaires sont déposés (voir la page <Link href="/cookies">cookies</Link>).</li>
    </ul>

    <h2>Finalités et bases légales</h2>
    <table className="legal-table">
      <thead><tr><th>Finalité</th><th>Base légale</th></tr></thead>
      <tbody>
        <tr><td>Vérifier les disponibilités, enregistrer et gérer votre réservation, organiser votre arrivée</td><td>Exécution du contrat</td></tr>
        <tr><td>Encaisser le paiement et prévenir la fraude</td><td>Exécution du contrat et intérêt légitime</td></tr>
        <tr><td>Répondre à vos demandes et réclamations</td><td>Intérêt légitime</td></tr>
        <tr><td>Tenir la comptabilité et répondre aux obligations fiscales, dont la taxe de séjour</td><td>Obligation légale</td></tr>
        <tr><td>Sécuriser le site et l’espace d’administration</td><td>Intérêt légitime</td></tr>
      </tbody>
    </table>
    <p>SAS JIREH n’envoie pas de prospection commerciale sans votre accord préalable et ne vend jamais vos données.</p>

    <h2>Durées de conservation</h2>
    <ul>
      <li>Données de réservation et échanges : 3 ans après la fin du séjour, puis suppression ou anonymisation.</li>
      <li>Pièces comptables (factures, paiements) : 10 ans, conformément à l’article L123-22 du Code de commerce.</li>
      <li>Demandes de réservation non payées : <Todo>durée, par exemple 6 mois</Todo>.</li>
    </ul>

    <h2>Destinataires et sous-traitants</h2>
    <p>Vos données sont accessibles uniquement aux personnes habilitées de SAS JIREH et aux prestataires suivants, dans la limite de leurs missions :</p>
    <ul>
      <li>Supabase (base de données), serveurs situés en Irlande, dans l’Union européenne ;</li>
      <li>Stripe Payments Europe, Ltd. (paiement en ligne), Irlande ;</li>
      <li>Vercel Inc. (hébergement du site), États-Unis ;</li>
      <li><Todo>prestataire d’envoi des e-mails de confirmation, le cas échéant</Todo>.</li>
    </ul>
    <p>Certains de ces prestataires appartiennent à des groupes établis hors de l’Union européenne, notamment aux États-Unis. Les transferts éventuels sont encadrés par les garanties prévues par le RGPD (décision d’adéquation ou clauses contractuelles types de la Commission européenne).</p>

    <h2>Sécurité</h2>
    <p>Les échanges avec le site sont chiffrés (HTTPS). L’accès aux données de réservation est réservé à l’administration, protégée par authentification ; les adresses exactes des logements sont conservées séparément et ne sont jamais publiées.</p>

    <h2>Vos droits</h2>
    <p>Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation du traitement, d’opposition et de portabilité de vos données, ainsi que du droit de définir des directives relatives à leur sort après votre décès. Pour les exercer, écrivez à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ; une réponse vous est apportée dans un délai d’un mois. Un justificatif d’identité peut être demandé en cas de doute raisonnable.</p>
    <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).</p>
  </article>;
}
