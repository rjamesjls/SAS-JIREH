'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Users, Search } from 'lucide-react';
export function StayExplorer() {
  const router = useRouter(); const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    const arrival = String(data.get('arrival')); const departure = String(data.get('departure'));
    if (!arrival || !departure || departure <= arrival) { setError('Choisissez un départ après votre arrivée.'); return; }
    router.push(`/appartements?${new URLSearchParams({arrival, departure, guests:String(data.get('guests'))})}`);
  }
  return <div className="search-wrap container"><form className="search-form" onSubmit={submit} aria-label="Rechercher un séjour">
    <label><span><CalendarDays size={18}/>Arrivée</span><input type="date" name="arrival" aria-label="Date d’arrivée" required/></label>
    <label><span><CalendarDays size={18}/>Départ</span><input type="date" name="departure" aria-label="Date de départ" required/></label>
    <label><span><Users size={18}/>Voyageurs</span><select name="guests" defaultValue="2" aria-label="Nombre de voyageurs">{[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n} voyageur(s)</option>)}</select></label>
    <button className="button search-button"><Search size={18}/>Rechercher</button>
  </form>{error && <p className="form-error" role="alert">{error}</p>}<p className="search-note">Pour toute demande de séjour : contact@sasjireh.com</p></div>;
}
