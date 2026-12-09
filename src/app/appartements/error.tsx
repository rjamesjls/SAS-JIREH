'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="container section" role="alert"><h1 className="page-title">Le catalogue n’a pas pu être chargé.</h1><p className="page-intro">Veuillez réessayer ou nous contacter par e-mail.</p><button className="button" onClick={reset}>Réessayer</button></div>;}
