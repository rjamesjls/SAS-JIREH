import type { Metadata } from 'next';
import Link from 'next/link';
import { Todo, LegalIntro, LEGAL_UPDATED, CONTACT_EMAIL } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Mentions légales | SAS JIREH',
  description: 'Informations légales relatives au site SAS JIREH, éditeur et hébergeur.',
  alternates: { canonical: '/mentions-legales' },
};

export default function Page() {
  return <article>
    <LegalIntro eyebrow="INFORMATIONS LÉGALES" title="Mentions légales" updated={LEGAL_UPDATED}/>

    <p>Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN), les informations suivantes sont portées à la connaissance des utilisateurs du site.</p>

    <h2>Éditeur du site</h2>
    <ul>
      <li>Dénomination : JIREH (nom d’usage : SAS JIREH)</li>
      <li>Forme juridique : société par actions simplifiée (SAS)</li>
      <li>Capital social : 300 €</li>
      <li>Siège social : 10 allée de la Résidence du Maroni, 97320 Saint-Laurent-du-Maroni, Guyane</li>
      <li>Immatriculation : RCS Cayenne 924 795 966 — EUID FR9731.924795966</li>
      <li>Numéro de TVA intracommunautaire : <Todo>numéro, ou mention « non applicable »</Todo></li>
      <li>Directrice de la publication : Richaldine Nysia Meda, présidente</li>
      <li>Contact : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> — <Todo>téléphone</Todo></li>
    </ul>

    <h2>Activité de location meublée de tourisme</h2>
    <p>SAS JIREH propose à la location de courte durée des appartements et maisons meublés de la collection « Au Royaume de Naina ». Lorsque la réglementation de la commune l’exige, chaque logement fait l’objet d’une déclaration en mairie ou d’un numéro d’enregistrement, indiqué sur sa fiche : <Todo>numéros d’enregistrement ou références de déclaration par logement</Todo>.</p>

    <h2>Hébergement</h2>
    <ul>
      <li>Site internet : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis — vercel.com</li>
      <li>Base de données et photographies : Supabase, serveurs situés dans l’Union européenne (Irlande)</li>
      <li>Paiements en ligne : Stripe Payments Europe, Ltd., Dublin (Irlande)</li>
    </ul>

    <h2>Conception et réalisation</h2>
    <p>Studio JLS — Romario James, entrepreneur individuel, SIRET 853 012 615 00011.</p>

    <h2>Propriété intellectuelle</h2>
    <p>L’ensemble des éléments du site (textes, logos, marque « Au Royaume de Naina », photographies, mise en page) est la propriété de SAS JIREH ou fait l’objet d’une autorisation d’utilisation. Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite et peut constituer une contrefaçon (articles L335-2 et suivants du Code de la propriété intellectuelle).</p>
    <p>Crédits photographiques : <Todo>auteur des photographies des logements</Todo>.</p>

    <h2>Responsabilité</h2>
    <p>SAS JIREH s’efforce de fournir des informations exactes et à jour. Les descriptions, photographies et équipements des logements sont présentés de bonne foi ; de légères différences peuvent exister. SAS JIREH ne saurait être tenue responsable d’une interruption du site, d’un dysfonctionnement technique ou du contenu des sites tiers vers lesquels des liens renvoient.</p>

    <h2>Données personnelles et cookies</h2>
    <p>Le traitement de vos données est décrit dans la <Link href="/confidentialite">politique de confidentialité</Link>, et l’usage des cookies dans la page <Link href="/cookies">cookies</Link>.</p>

    <h2>Médiation de la consommation</h2>
    <p>Conformément aux articles L612-1 et suivants du Code de la consommation, tout client consommateur peut recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable d’un litige, après une réclamation écrite préalable restée sans réponse satisfaisante auprès de SAS JIREH. Médiateur désigné : <Todo>nom, adresse et site internet du médiateur</Todo>.</p>

    <h2>Droit applicable</h2>
    <p>Le présent site et ses mentions légales sont soumis au droit français.</p>
  </article>;
}
