'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
export function Gallery({images}:{images:{url:string;alt:string}[]}){
 const [active,setActive]=useState(0);const dialog=useRef<HTMLDialogElement>(null);
 if(!images.length)return <div className="gallery-empty">Les photographies de cet appartement seront ajoutées prochainement.</div>;
 const selected=images[active];
 return <div className="gallery"><button className="gallery-main" onClick={()=>dialog.current?.showModal()} aria-label="Agrandir la photographie"><Image src={selected.url} alt={selected.alt} fill sizes="(max-width: 700px) 100vw, 80vw" priority/></button><div className="gallery-thumbs" aria-label="Photographies du logement">{images.map((i,n)=><button key={i.url} onClick={()=>setActive(n)} aria-label={`Voir la photographie ${n+1} : ${i.alt}`} aria-pressed={n===active}><Image src={i.url} alt="" width={130} height={90}/></button>)}</div><dialog ref={dialog} className="gallery-dialog" aria-label="Photographie agrandie"><button className="button" autoFocus onClick={()=>dialog.current?.close()}>Fermer</button><div className="gallery-full"><Image src={selected.url} alt={selected.alt} fill sizes="90vw"/></div><p>{selected.alt}</p></dialog></div>;
}
