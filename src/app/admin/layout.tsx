import type { Metadata } from 'next';
import './admin.css';
export const metadata:Metadata={title:'Administration | SAS JIREH',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return children;}
