'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="admin-panel" role="alert"><h1>Le chargement a été interrompu.</h1><p>Vos données n’ont pas pu être récupérées. Réessayez ou reconnectez-vous.</p><button className="button" onClick={reset}>Réessayer</button> <a className="text-link" href="/admin/connexion">Connexion</a></section>;}
