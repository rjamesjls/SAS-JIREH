'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';
export function PageMotion({children}:{children:React.ReactNode}){
 const path=usePathname();const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const node=ref.current;if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const animation=node.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});
 return ()=>animation.cancel();
 },[path]);
 return <div ref={ref} className="page-motion">{children}</div>;
}
