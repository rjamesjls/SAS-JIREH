'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="container header-inner">
    <a className="brand" href="/" aria-label="SAS JIREH — accueil"><Image src="/brand/logo-navigation.png" alt="SAS JIREH — Au Royaume de Naina" width={230} height={82} priority /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>{open ? <X /> : <Menu />}</button>
    <nav id="navigation" className={open ? 'navigation open' : 'navigation'} aria-label="Navigation principale" onClick={() => setOpen(false)}>
      <a href="/appartements">Nos appartements</a><a href="/#collection">L’esprit Naina</a><a href="/#sejour">Votre séjour</a><a href="mailto:contact@sasjireh.com" className="button button-small">Nous contacter</a>
    </nav>
  </div></header>;
}
