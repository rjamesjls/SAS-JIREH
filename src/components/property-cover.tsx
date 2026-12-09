'use client';
import Image from 'next/image';
import {useState} from 'react';
import {ImageIcon} from 'lucide-react';
export function PropertyCover({image}:{image?:{url:string;alt:string}}){
 const [failed,setFailed]=useState<string|null>(null);
 return <div className="property-image">{image&&failed!==image.url?<Image src={image.url} alt={image.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px" onError={()=>setFailed(image.url)}/>:<div className="photo-placeholder"><ImageIcon aria-hidden="true"/><span>{image?'Photo momentanément indisponible':'Photographies à ajouter'}</span></div>}</div>;
}
