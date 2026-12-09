// Remplace les galeries des logements de TEST (adresse en test-) par des photos générées avec Magnific (architecture moderne, Guyane).
// Usage : node --env-file=.env.local scripts/replace-test-photos.mjs
// Les liens de téléchargement restent valides environ 2 jours.
import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import { randomUUID } from 'node:crypto';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error('NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY manquant dans .env.local'); process.exit(1); }
const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const photos = {
 "test-naina-fleuve": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313932637/render.jpg?token=exp=1797033600~hmac=82c1cc81113ad11c1c02bc5344e7e42993c91468fb531fe427d26d2cffc84172",
   "alt": "Séjour contemporain aux grandes baies vitrées"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313945915/render.jpg?token=exp=1797033600~hmac=6820a75f9742891d3d972eb9fe8c87f6fa3afe050a26302b066a6cc8055d5614",
   "alt": "Chambre en béton et bois chaleureux"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313946785/render.jpg?token=exp=1797033600~hmac=ef57f3517800684ad3be586e06d11a300f1ffa0b52d5d1d9e87ad7eda4c23351",
   "alt": "Cuisine minimaliste en bois et béton"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313947211/render.jpg?token=exp=1797033600~hmac=16d72cdadfb5607228158a56e83f6e0c18d4a58c53e974207c473e2b95133626",
   "alt": "Salle de bain en pierre naturelle avec douche à l’italienne"
  }
 ],
 "test-naina-maroni": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313932730/render.jpg?token=exp=1797033600~hmac=99e8a73d92f47e33fc1279a23a1a93004cf3f0d632842b22d23230265b805a97",
   "alt": "Villa contemporaine aux volumes blancs"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313947377/render.jpg?token=exp=1797033600~hmac=85a31f2e5da5831416c424f4cab463be367dc7d5be5905825cd35b1e9b36df94",
   "alt": "Séjour et salle à manger ouverts sur le jardin"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313949196/render.jpg?token=exp=1797033600~hmac=36f3cf2c2c995ed2f142d17ee5367868a1d667c36302a7bd693c9a0eab3864d9",
   "alt": "Chambre principale ivoire et or"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313949138/render.jpg?token=exp=1797033600~hmac=68091121f01a2a1458d0032b1034a81c9be7375f0c2235565ef67d0fb0132b6c",
   "alt": "Seconde chambre avec deux lits simples"
  }
 ],
 "test-naina-apatou": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313933494/render.jpg?token=exp=1797033600~hmac=fac5279e50681d4875bdd5301181212e24b466ed13482d4dee383f8f44e68c99",
   "alt": "Lodge d’architecte en verre et bois sombre au bord du Maroni"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313949213/render.jpg?token=exp=1797033600~hmac=db04e7560d2eb97434b4bead0a51583ebc97307a66514ad120904c3728d17f0b",
   "alt": "Séjour du lodge ouvert sur la forêt"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313952092/render.jpg?token=exp=1797033600~hmac=d202e2ffa2aff42d0cba4dd79f3ed6acd2eccbfe5b4f261935ada4a8eea5bc39",
   "alt": "Chambre face à la forêt amazonienne"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313952686/render.jpg?token=exp=1797033600~hmac=b01b2253da2c77b20f2228249939777acf391640bddb09d60ef8d816fa74ab2d",
   "alt": "Salle de bain avec vue sur la forêt"
  }
 ],
 "test-naina-mana": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313934477/render.jpg?token=exp=1797033600~hmac=c9ed08db1cbc7f0b09989c2962dd647437463775f6472f157f4993e7ac3c5444",
   "alt": "Villa minimaliste ouverte sur le jardin tropical"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313953139/render.jpg?token=exp=1797033600~hmac=2ae3d564051003d909c3612e669da5c659dc46e2e495ead0f3c817107dd6ed0c",
   "alt": "Chambre ouverte sur le jardin"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313953684/render.jpg?token=exp=1797033600~hmac=18df0b26d17e44d60567f00f638e77a85f07ed9e9fe17f048cddafc9b5c1c2a0",
   "alt": "Jardin tropical et terrasse en bois"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313954029/render.jpg?token=exp=1797033600~hmac=dda28316c4dc284f41721c3b8bb72e2e5f4d6a0f751227c3559b6f607eb4dc46",
   "alt": "Cuisine blanche et gris perle avec îlot"
  }
 ],
 "test-naina-kourou": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313933799/render.jpg?token=exp=1797033600~hmac=d0928da3a7c2df12822f5779da47f001c133c20ea6dc7f0352bfcae515d10748",
   "alt": "Villa contemporaine et sa piscine"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313955991/render.jpg?token=exp=1797033600~hmac=985877d27330a3b2230361d5358d2557f4ef0176a73727e983ee2dfd35102944",
   "alt": "Séjour ouvert sur la piscine"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313959212/render.jpg?token=exp=1797033600~hmac=f81fff22c63e21618b59d42f26439cd04bb5e1c0899f67c2db6c8c7df2d38c80",
   "alt": "Chambre principale aux accents bleu saphir"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313960425/render.jpg?token=exp=1797033600~hmac=254b1061d2f4e354ee928cc23f5fc2b07c163be4e25cc23cc3970a8d7ef8e275",
   "alt": "Salle de bain en pierre bleue"
  }
 ],
 "test-naina-cayenne": [
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313934971/render.jpg?token=exp=1797033600~hmac=bc5574f936f517630ed85bd9e62ec524226832a6000a0ec32ce3e42ec7707ebc",
   "alt": "Penthouse aux baies vitrées sur Cayenne"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313960862/render.jpg?token=exp=1797033600~hmac=5da7688be0527abded5be00a502c03718e64f6f9cb7158f14388ddef0b3db648",
   "alt": "Chambre bordeaux et or"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313960598/render.jpg?token=exp=1797033600~hmac=ea0b7d51baf28d51d10b51e33a374887ae9502ca2e54c6611decc2e2beb440ff",
   "alt": "Toit-terrasse avec vue sur la ville"
  },
  {
   "url": "https://pikaso.cdnpk.net/private/production/6313961737/render.jpg?token=exp=1797033600~hmac=858497da10d11d09cc3f5d4be761c01715c22e7b432361b0c4a8887145efb1f0",
   "alt": "Espace de travail"
  }
 ]
};

for (const [slug, list] of Object.entries(photos)) {
  if (!slug.startsWith('test-')) throw new Error('Logement non test refusé : ' + slug);
  const { data: prop, error } = await db.from('properties').select('id,name').eq('slug', slug).single();
  if (error || !prop) { console.error('Introuvable :', slug); continue; }
  // 1. Préparer toutes les nouvelles photos avant de toucher aux anciennes.
  const prepared = [];
  for (const photo of list) {
    const res = await fetch(photo.url);
    if (!res.ok) throw new Error(`Téléchargement impossible (${res.status}) — lien expiré ? ` + photo.alt);
    const webp = await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    prepared.push({ webp, alt: photo.alt });
  }
  // 2. Retirer les anciennes photos de ce logement de test.
  const { data: old } = await db.from('property_images').select('id,storage_path').eq('property_id', prop.id);
  if (old?.length) {
    await db.storage.from('property-photos').remove(old.map(o => o.storage_path));
    await db.from('property_images').delete().eq('property_id', prop.id);
  }
  // 3. Envoyer les nouvelles.
  for (const [position, p] of prepared.entries()) {
    const path = `${prop.id}/${randomUUID()}.webp`;
    const up = await db.storage.from('property-photos').upload(path, p.webp, { contentType: 'image/webp', upsert: false });
    if (up.error) throw up.error;
    const ins = await db.from('property_images').insert({ property_id: prop.id, storage_path: path, alt: p.alt, position });
    if (ins.error) throw ins.error;
  }
  console.log('✓', prop.name, '—', prepared.length, 'photos remplacées');
}
console.log('Terminé.');
