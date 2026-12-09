import {
  Wifi, AirVent, Fan, CookingPot, WashingMachine, SquareParking, Waves, Trees, Sun, Coffee, Laptop, BedDouble, Bath,
  ShowerHead, Tv, Utensils, Refrigerator, Microwave, Flame, PawPrint, Baby, Accessibility, ShieldCheck, Shirt, Lock,
  Umbrella, Dumbbell, Building2, Droplets, Sofa, Check, type LucideIcon,
} from 'lucide-react';

// Les équipements sont saisis en texte libre dans l’admin : l’icône est choisie d’après les mots qu’ils contiennent.
// L’ordre compte : la première règle qui correspond l’emporte. Sans correspondance, une coche est affichée.
const rules: [RegExp, LucideIcon][] = [
  [/wi-?fi|internet|fibre/, Wifi],
  [/climatis|clim\b/, AirVent],
  [/ventilat/, Fan],
  [/lave-?linge|machine à laver|s[eè]che-?linge/, WashingMachine],
  [/lave-?vaisselle|vaisselle|couverts|ustensiles/, Utensils],
  [/r[ée]frig[ée]rateur|frigo|cong[ée]lateur/, Refrigerator],
  [/micro-?ondes/, Microwave],
  [/caf[ée]|cafeti[eè]re|nespresso|bouilloire/, Coffee],
  [/cuisine|plaque|four\b/, CookingPot],
  [/barbecue|bbq|plancha/, Flame],
  [/parking|garage|stationnement|carport/, SquareParking],
  [/piscine|jacuzzi|\bspa\b/, Waves],
  [/jardin|arbor[ée]|for[êe]t/, Trees],
  [/terrasse|varangue|v[ée]randa|pergola/, Sun],
  [/balcon|\bvue\b/, Building2],
  [/plage|transat|parasol/, Umbrella],
  [/espace de travail|bureau|t[ée]l[ée]travail/, Laptop],
  [/t[ée]l[ée]vis|\btv\b|netflix|canal\+/, Tv],
  [/linge de maison|draps|serviettes|linge de lit/, Shirt],
  [/baignoire|salle de bain/, Bath],
  [/douche/, ShowerHead],
  [/eau chaude|chauffe-?eau/, Droplets],
  [/\blits?\b|chambre|literie/, BedDouble],
  [/canap[ée]|salon|s[ée]jour/, Sofa],
  [/moustiquaire|alarme|s[ée]curit|gardien/, ShieldCheck],
  [/coffre|serrure|cl[ée]|bo[iî]te à cl/, Lock],
  [/animaux|chiens?\b|\bchats?\b/, PawPrint],
  [/b[ée]b[ée]|enfant|berceau|chaise haute/, Baby],
  [/pmr|accessible|plain-?pied/, Accessibility],
  [/sport|fitness|salle de gym/, Dumbbell],
];

export function amenityIcon(label: string): LucideIcon {
  const text = label.toLowerCase();
  return rules.find(([pattern]) => pattern.test(text))?.[1] ?? Check;
}

export function AmenityIcon({ label, size = 18 }: { label: string; size?: number }) {
  const Icon = amenityIcon(label);
  return <Icon size={size} aria-hidden="true" className="amenity-icon"/>;
}
