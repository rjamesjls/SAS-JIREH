'use client';
import {useEffect,useState} from 'react';
import {LayoutGrid,List} from 'lucide-react';
export function PropertyDisplay({children,storageKey='catalogue'}:{children:React.ReactNode;storageKey?:string}){
 const [mode,setMode]=useState<'grid'|'list'>('grid');
 useEffect(()=>{try{const saved=localStorage.getItem(`jireh-view-${storageKey}`);if(saved==='grid'||saved==='list')setMode(saved);}catch{/* Storage may be disabled. */}},[storageKey]);
 function choose(next:'grid'|'list'){setMode(next);try{localStorage.setItem(`jireh-view-${storageKey}`,next);}catch{/* Preference is optional. */}}
 return <section aria-label="Affichage des appartements"><div className="display-toolbar"><span>Votre collection, à votre façon</span><div role="group" aria-label="Mode d’affichage"><button type="button" aria-pressed={mode==='grid'} onClick={()=>choose('grid')}><LayoutGrid size={17}/>Cartes</button><button type="button" aria-pressed={mode==='list'} onClick={()=>choose('list')}><List size={17}/>Liste</button></div></div><div className={`property-display property-display--${mode}`}>{children}</div></section>;
}
