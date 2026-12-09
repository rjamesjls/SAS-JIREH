import type { Metadata } from 'next';
import './globals.css';
import './catalogue.css';
import './experience.css';
import {PageMotion} from '@/components/page-motion';
import { RecoveryRedirect } from '@/components/admin/password-forms';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sasjireh.com'),
  title: 'SAS JIREH | Au Royaume de Naina',
  description: 'Découvrez l’univers Au Royaume de Naina : appartements meublés pour vos séjours de courte durée avec SAS JIREH.',
  alternates: { canonical: '/' },
  robots: { index: false, follow: false },
  icons: { icon: '/brand/monogramme.png', apple: '/brand/monogramme.png' },
  openGraph: { title: 'SAS JIREH | Au Royaume de Naina', description: 'Votre séjour mérite une adresse de choix.', locale: 'fr_FR', type: 'website' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr" data-scroll-behavior="smooth"><body><RecoveryRedirect/><a className="skip-link" href="#contenu">Aller au contenu</a><PageMotion>{children}</PageMotion></body></html>; }
