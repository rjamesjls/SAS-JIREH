import Link from 'next/link';
import {requireAdmin} from '@/lib/admin-auth';
import {readFinance} from '@/lib/admin-finance';
import {FinanceSummary} from '@/components/admin/finance-summary';
export default async function Page(){
 const {db}=await requireAdmin();const [properties,bookings]=await Promise.all([db.from('properties').select('id,name,status'),readFinance()]);
 if(properties.error)throw new Error('Tableau de bord indisponible');
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris'}).format(new Date());
 const confirmed=bookings.filter(b=>b.status==='confirmed');
 const arrivals=confirmed.filter(b=>b.arrival>=today).sort((a,b)=>a.arrival.localeCompare(b.arrival)).slice(0,5);
 const ongoing=confirmed.filter(b=>b.arrival<=today&&b.departure>today);
 return <><p className="eyebrow">VOTRE ACTIVITÉ</p><h1>Vue d’ensemble</h1><p className="admin-intro">Votre collection, vos prochains séjours et le suivi des paiements.</p>
 <div className="admin-stats"><div><strong>{properties.data.filter(p=>p.status==='published').length}</strong><span>appartements publiés sur {properties.data.length}</span></div><div><strong>{confirmed.length}</strong><span>réservations confirmées, tests inclus</span></div><div><strong>{ongoing.length}</strong><span>séjours en cours, tests inclus</span></div><div><strong>{bookings.filter(b=>b.status==='pending').length}</strong><span>paiements en attente</span></div></div>
 <FinanceSummary rows={bookings}/><Link className="text-link" href="/admin/finances">Consulter le tableau financier détaillé</Link>
 <section className="admin-panel"><h2>Les prochaines arrivées</h2>{arrivals.length?<div className="table-scroll"><table><thead><tr><th>Client</th><th>Appartement</th><th>Arrivée</th><th>Départ</th><th>Détails</th></tr></thead><tbody>{arrivals.map(b=><tr key={b.id}><td>{b.guest_name||'Non renseigné'}</td><td>{properties.data.find(p=>p.id===b.property_id)?.name}</td><td>{b.arrival}</td><td>{b.departure}</td><td><Link className="text-link" href={`/admin/reservations?q=${b.id}`}>Consulter</Link></td></tr>)}</tbody></table></div>:<p>Aucune arrivée confirmée à venir.</p>}</section>
 <section className="admin-panel"><h2>Votre collection</h2><p>{properties.data.filter(p=>p.status==='draft').length} brouillon(s) et {properties.data.filter(p=>p.status==='hidden').length} appartement(s) masqué(s).</p><div className="admin-heading"><Link className="button" href="/admin/appartements/nouveau">Ajouter un appartement</Link><Link className="text-link" href="/admin/parametres">Régler les options d’acompte</Link></div></section>
 <div className="admin-notice">Les paiements Stripe sont actuellement en mode test. Les montants simulés sont séparés des recettes réelles ; les remboursements et encaissements sur place ne sont pas suivis.</div></>;
}
