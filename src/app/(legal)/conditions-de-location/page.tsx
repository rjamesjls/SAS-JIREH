import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalIntro, LEGAL_UPDATED, CONTACT_EMAIL } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Conditions de location | SAS JIREH',
  description: 'Conditions générales de location des logements SAS JIREH : réservation, paiement, annulation, séjour.',
  alternates: { canonical: '/conditions-de-location' },
};

export default function Page() {
  return <article>
    <LegalIntro eyebrow="INFORMATIONS LÉGALES" title="Conditions générales de location" updated={LEGAL_UPDATED}/>

    <h2>1. Objet</h2>
    <p>Les présentes conditions régissent la location saisonnière de courte durée des logements meublés proposés par la société JIREH, SAS au capital de 300 €, immatriculée au RCS de Cayenne sous le numéro 924 795 966, dont le siège est situé 10 allée de la Résidence du Maroni, 97320 Saint-Laurent-du-Maroni (ci-après « SAS JIREH » ou « le loueur ») sur le site, à toute personne physique majeure (ci-après « le voyageur »). La location est consentie pour un usage d’habitation temporaire, à titre de résidence de vacances ou de séjour professionnel. Toute réservation implique l’acceptation des présentes conditions et du règlement propre au logement réservé.</p>

    <h2>2. Réservation</h2>
    <p>Le voyageur choisit ses dates et le nombre de personnes ; le site vérifie la disponibilité et calcule le prix du séjour. La réservation devient ferme à la réception du paiement en ligne et à son enregistrement par le loueur. Tant que le paiement n’est pas confirmé, les dates peuvent être temporairement bloquées mais aucune réservation n’est garantie.</p>
    <p>Une confirmation récapitulant le logement, les dates, le nombre de voyageurs et les montants payés et restant dus est communiquée au voyageur. Le nombre d’occupants ne peut dépasser la capacité indiquée sur la fiche du logement.</p>

    <h2>3. Prix</h2>
    <p>Les prix sont indiqués en euros, toutes taxes comprises. Le prix du séjour comprend le prix des nuits, qui peut varier selon la saison, et les frais de ménage indiqués sur la fiche du logement.</p>
    <p><strong>Taxe de séjour :</strong> la taxe de séjour n’est pas comprise dans le prix affiché. Elle est due par personne et par nuit selon le barème en vigueur dans la commune du logement, et réglée selon les modalités précisées lors de la confirmation de la réservation. Les personnes mineures en sont exonérées.</p>

    <h2>4. Paiement</h2>
    <p>Le paiement en ligne est réalisé par carte bancaire via la plateforme sécurisée Stripe ; SAS JIREH n’a jamais accès aux données complètes de la carte. Selon le logement et la durée du séjour, le voyageur choisit :</p>
    <ul>
      <li>le paiement intégral en ligne du séjour, frais de ménage compris ;</li>
      <li>ou, lorsque cette option est proposée, un acompte de 50 % du prix des nuits payé en ligne. Le solde des nuits et les frais de ménage sont alors réglés sur place, au plus tard à l’arrivée, selon les moyens de paiement indiqués lors de la confirmation.</li>
    </ul>
    <p>Un dépôt de garantie peut être demandé pour certains logements ; son montant et ses modalités sont alors précisés avant la confirmation de la réservation.</p>

    <h2>5. Absence de droit de rétractation</h2>
    <p>Conformément à l’article L221-28, 12° du Code de la consommation, le droit de rétractation ne s’applique pas aux prestations d’hébergement fournies à une date ou selon une périodicité déterminée. L’annulation du séjour est régie par l’article 6 ci-dessous.</p>

    <h2>6. Annulation par le voyageur</h2>
    <p>Toute annulation doit être adressée par écrit à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. La date de réception fait foi.</p>
    <ul>
      <li><strong>Plus de 7 jours avant l’arrivée :</strong> remboursement intégral des sommes versées.</li>
      <li><strong>Entre 7 jours et 48 heures avant l’arrivée :</strong> SAS JIREH conserve 50 % du prix des nuits ; le surplus éventuellement versé, frais de ménage compris, est remboursé.</li>
      <li><strong>Moins de 48 heures avant l’arrivée, ou absence de présentation :</strong> aucun remboursement des nuits. Les frais de ménage versés sont remboursés.</li>
    </ul>
    <p>Un départ anticipé ou une arrivée retardée ne donne lieu à aucun remboursement. Les remboursements sont effectués sous 14 jours, par le moyen de paiement utilisé lors de la réservation.</p>

    <h2>7. Annulation ou modification par le loueur</h2>
    <p>Si SAS JIREH devait annuler une réservation, pour un motif indépendant de la volonté du voyageur, l’intégralité des sommes versées est remboursée sous 14 jours. SAS JIREH s’efforce de proposer en priorité un logement de catégorie équivalente, que le voyageur reste libre de refuser.</p>

    <h2>8. Arrivée et départ</h2>
    <p>Sauf indication contraire sur la fiche du logement, l’arrivée se fait à partir de 12 h et le départ au plus tard à 11 h 30. Le voyageur communique son heure d’arrivée prévue. L’adresse exacte et les modalités de remise des clés sont transmises après confirmation de la réservation.</p>

    <h2>9. Utilisation du logement</h2>
    <ul>
      <li>Le voyageur occupe le logement paisiblement, en bon père de famille, et respecte le règlement intérieur affiché sur la fiche du logement.</li>
      <li>Les fêtes, nuisances sonores et activités contraires à l’ordre public ou au voisinage sont interdites.</li>
      <li>Il est interdit de fumer à l’intérieur du logement. Les animaux ne sont acceptés qu’avec l’accord préalable du loueur.</li>
      <li>La sous-location ou la cession de la réservation est interdite.</li>
      <li>Le voyageur signale sans délai tout dommage ou dysfonctionnement. Les dégradations qui lui sont imputables restent à sa charge.</li>
    </ul>

    <h2>10. Assurance et responsabilité</h2>
    <p>Le voyageur est invité à vérifier que son assurance responsabilité civile couvre les séjours en location saisonnière. SAS JIREH ne saurait être tenue responsable des objets personnels laissés dans le logement, ni des désagréments liés à des événements extérieurs (coupures de réseau, travaux de voirie, conditions météorologiques) qui ne relèvent pas de son fait.</p>

    <h2>11. Réclamations et médiation</h2>
    <p>Toute réclamation doit être adressée par écrit à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, de préférence pendant le séjour pour permettre d’y remédier. À défaut de solution amiable, le voyageur consommateur peut saisir gratuitement le médiateur de la consommation indiqué dans les <Link href="/mentions-legales">mentions légales</Link>.</p>

    <h2>12. Données personnelles</h2>
    <p>Les informations recueillies lors de la réservation sont traitées conformément à la <Link href="/confidentialite">politique de confidentialité</Link>.</p>

    <h2>13. Droit applicable</h2>
    <p>Les présentes conditions sont soumises au droit français. En cas de litige, et à défaut d’accord amiable, les tribunaux compétents sont ceux désignés par les règles de droit commun ; le voyageur consommateur peut saisir la juridiction de son lieu de résidence.</p>
  </article>;
}
