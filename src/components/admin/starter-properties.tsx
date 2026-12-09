'use client';
import {useActionState} from 'react';
import {createStarterProperties} from '@/app/admin/actions';
export function StarterProperties(){
 const [result,action,pending]=useActionState(createStarterProperties,{});
 return <section className="admin-panel"><h2>Trois appartements à personnaliser</h2><p>Naina Ambre, Naina Ivoire et Naina Rubis. Chaque fiche sera créée en brouillon : 2 voyageurs, 1 chambre, 1 lit, 1 salle de bain, 100 €/nuit, 30 € de ménage, 2 nuits minimum. Arrivée à 12 h et départ à 11 h 30. Valeurs provisoires à vérifier. Les photos réelles restent à ajouter.</p><form action={action}><button className="button" disabled={pending}>{pending?'Création…':'Créer les trois brouillons'}</button>{result.error&&<p role="alert">{result.error}</p>}{result.success&&<p role="status">{result.success}</p>}</form></section>;
}
