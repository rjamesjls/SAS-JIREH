'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getAvailability, type BusyRange } from '@/app/reservation/actions';

// Calendrier des disponibilités en temps réel : rechargé à l’ouverture, toutes les 60 secondes et au retour sur l’onglet.
// Une nuit est occupée si une réservation confirmée, un paiement en cours ou un blocage la couvre.
// Le jour de départ d’un séjour existant reste libre pour une nouvelle arrivée.

export type StayDates = { arrival: string; departure: string };

const REFRESH_MS = 60_000;
const MONTHS_AHEAD = 18;
const WEEKDAYS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const nightsBetween = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86_400_000);
const longDate = (s: string) => parse(s).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

function busyNights(ranges: BusyRange[]) {
  const nights = new Set<string>();
  for (const r of ranges) for (let d = r.starts_on; d < r.ends_on; d = addDays(d, 1)) nights.add(d);
  return nights;
}

export function AvailabilityCalendar({ property, minimumNights, value, onChange, months = 2 }: {
  property: string; minimumNights: number; value: StayDates; onChange: (dates: StayDates) => void; months?: number;
}) {
  const today = useMemo(() => iso(new Date()), []);
  const [busy, setBusy] = useState<Set<string> | null>(null);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [offset, setOffset] = useState(0);
  const [hint, setHint] = useState('');
  const [visibleMonths, setVisibleMonths] = useState(months);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)');
    const update = () => setVisibleMonths(query.matches ? 1 : months);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [months]);

  const load = useCallback(async () => {
    const r = await getAvailability(property).catch(() => ({ error: 'Disponibilités momentanément indisponibles.' } as { ranges?: BusyRange[]; error?: string }));
    if (r.ranges) { setBusy(busyNights(r.ranges)); setError(''); setUpdatedAt(new Date()); } else setError(r.error || 'Disponibilités momentanément indisponibles.');
  }, [property]);

  useEffect(() => {
    load();
    const timer = window.setInterval(load, REFRESH_MS);
    const onFocus = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', onFocus);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onFocus); };
  }, [load]);

  // Si un séjour sélectionné devient indisponible après un rafraîchissement, il est retiré.
  useEffect(() => {
    if (!busy || !value.arrival) return;
    const end = value.departure || addDays(value.arrival, 1);
    for (let d = value.arrival; d < end; d = addDays(d, 1)) if (busy.has(d)) { onChange({ arrival: '', departure: '' }); setHint('Ces dates viennent d’être réservées. Choisissez d’autres dates.'); return; }
  }, [busy, value, onChange]);

  const rangeIsFree = (a: string, b: string) => { for (let d = a; d < b; d = addDays(d, 1)) if (busy?.has(d)) return false; return true; };

  function pick(day: string) {
    if (!busy) return;
    const { arrival, departure } = value;
    if (arrival && !departure && day > arrival) {
      if (!rangeIsFree(arrival, day)) { setHint('Ce séjour comprend des nuits déjà réservées.'); return; }
      if (nightsBetween(arrival, day) < minimumNights) { setHint(`Séjour minimum : ${minimumNights} nuit(s).`); return; }
      setHint(''); onChange({ arrival, departure: day }); return;
    }
    if (busy.has(day)) { setHint('Cette nuit est déjà réservée.'); return; }
    setHint(''); onChange({ arrival: day, departure: '' });
  }

  const start = new Date(); start.setDate(1); start.setMonth(start.getMonth() + offset);
  const shown = Array.from({ length: visibleMonths }, (_, i) => new Date(start.getFullYear(), start.getMonth() + i, 1));
  const choosingDeparture = !!value.arrival && !value.departure;

  return <div className="availability">
    <div className="availability-head">
      <button type="button" onClick={() => setOffset(o => Math.max(0, o - 1))} disabled={offset === 0} aria-label="Mois précédent"><ChevronLeft size={18}/></button>
      <p className="availability-step" aria-live="polite">{!value.arrival ? 'Choisissez votre date d’arrivée' : choosingDeparture ? 'Choisissez votre date de départ' : `${nightsBetween(value.arrival, value.departure)} nuit(s) sélectionnée(s)`}</p>
      <button type="button" onClick={() => setOffset(o => Math.min(MONTHS_AHEAD - visibleMonths, o + 1))} disabled={offset >= MONTHS_AHEAD - visibleMonths} aria-label="Mois suivant"><ChevronRight size={18}/></button>
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="availability-months" aria-busy={!busy}>
      {shown.map(month => {
        const first = (month.getDay() + 6) % 7;
        const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        return <div key={iso(month)} className="availability-month">
          <p className="availability-title">{month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
          <div className="availability-grid" role="grid">
            {WEEKDAYS.map(w => <span key={w} className="availability-weekday" aria-hidden="true">{w}</span>)}
            {Array.from({ length: first }, (_, i) => <span key={'e' + i}/>)}
            {Array.from({ length: count }, (_, i) => {
              const day = iso(new Date(month.getFullYear(), month.getMonth(), i + 1));
              const past = day < today;
              const taken = !!busy?.has(day);
              // Un jour occupé reste choisissable comme départ si la nuit précédente est libre.
              const departureOnly = taken && choosingDeparture && day > value.arrival && rangeIsFree(value.arrival, day);
              const inStay = value.arrival && value.departure && day >= value.arrival && day <= value.departure;
              const edge = day === value.arrival || day === value.departure;
              const disabled = past || !busy || (taken && !departureOnly);
              const cls = ['availability-day', past && 'past', taken && 'taken', departureOnly && 'checkout', inStay && 'in-stay', edge && 'edge'].filter(Boolean).join(' ');
              return <button key={day} type="button" className={cls} disabled={disabled} onClick={() => pick(day)} aria-pressed={!!edge}
                aria-label={`${longDate(day)}${past ? ', passé' : taken && !departureOnly ? ', déjà réservé' : ', disponible'}`}>{i + 1}</button>;
            })}
          </div>
        </div>;
      })}
    </div>
    <div className="availability-legend"><span><i className="dot free"/>Disponible</span><span><i className="dot taken"/>Déjà réservé</span><span><i className="dot stay"/>Votre séjour</span></div>
    {hint && <p className="availability-hint" role="status">{hint}</p>}
    {value.arrival && <p className="availability-summary">Arrivée le <strong>{longDate(value.arrival)}</strong>{value.departure && <> · départ le <strong>{longDate(value.departure)}</strong></>}
      {' '}<button type="button" className="text-link" onClick={() => { setHint(''); onChange({ arrival: '', departure: '' }); }}>Effacer</button></p>}
    <p className="availability-updated">{busy ? `Disponibilités en temps réel${updatedAt ? `, mises à jour à ${updatedAt.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''}.` : 'Chargement des disponibilités…'} Minimum {minimumNights} nuit(s).</p>
  </div>;
}
