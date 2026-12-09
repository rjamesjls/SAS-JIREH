import Link from 'next/link';
export default function NotFound(){return <div className="container section"><h1 className="page-title">Cet appartement n’est pas disponible.</h1><p className="page-intro">Il n’existe pas ou n’est plus publié.</p><Link className="button" href="/appartements">Voir les appartements</Link></div>;}
