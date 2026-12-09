// Éléments communs aux pages légales.
export function LegalIntro({ eyebrow, title, updated }: { eyebrow: string; title: string; updated: string }) {
  return <>
    <p className="eyebrow">{eyebrow}</p>
    <h1 className="page-title">{title}</h1>
    <p className="legal-updated">Dernière mise à jour : {updated}</p>
  </>;
}

export const LEGAL_UPDATED = '9 décembre 2026';
export const CONTACT_EMAIL = 'contact@sasjireh.com';
