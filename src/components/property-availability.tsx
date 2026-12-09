'use client';
import Link from 'next/link';
import { useState } from 'react';
import { AvailabilityCalendar, type StayDates } from './availability-calendar';

// Disponibilités sur la fiche d’un logement : le voyageur choisit ses dates puis passe à la réservation.
export function PropertyAvailability({ property, slug, minimumNights }: { property: string; slug: string; minimumNights: number }) {
  const [dates, setDates] = useState<StayDates>({ arrival: '', departure: '' });
  const ready = dates.arrival && dates.departure;
  return <section className="property-availability" aria-labelledby="disponibilites">
    <h2 id="disponibilites">Disponibilités</h2>
    <AvailabilityCalendar property={property} minimumNights={minimumNights} value={dates} onChange={setDates}/>
    {ready && <Link className="button" href={`/reservation/${slug}?${new URLSearchParams({ arrival: dates.arrival, departure: dates.departure })}`}>Réserver ces dates</Link>}
  </section>;
}
