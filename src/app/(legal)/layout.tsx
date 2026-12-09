import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './legal.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><Header/><main id="contenu" className="container section legal">{children}</main><Footer/></>;
}
