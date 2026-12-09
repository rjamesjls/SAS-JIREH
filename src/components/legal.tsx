// Éléments communs aux pages légales.
// `Todo` signale une information à fournir par SAS JIREH : à remplacer avant la mise en ligne.
export function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="legal-todo">[À compléter : {children}]</mark>;
}

export function LegalIntro({ eyebrow, title, updated }: { eyebrow: string; title: string; updated: string }) {
  return <>
    <p className="eyebrow">{eyebrow}</p>
    <h1 className="page-title">{title}</h1>
    <p className="legal-updated">Dernière mise à jour : {updated}</p>
    <p className="legal-draft">Projet de document établi selon les usages courants. Il doit être relu et validé par un juriste avant la mise en ligne du site ; les passages surlignés restent à compléter.</p>
  </>;
}

export const LEGAL_UPDATED = '9 décembre 2026';
export const CONTACT_EMAIL = 'contact@sasjireh.com';
