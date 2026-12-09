// Importe les galeries de TEST (logements dont l'adresse commence par test-).
// Usage : node --env-file=.env.local scripts/import-test-photos.mjs
// Nécessite SUPABASE_SERVICE_ROLE_KEY dans .env.local (jamais publiée).
// À supprimer avec les logements de test avant la mise en ligne.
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
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132503_c1090652-3b23-47df-8b6d-45c38d3fc4df.png",
   "alt": "Salon lumineux aux tons ambre et bois clair"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132507_4c9b274d-4277-49e2-9ae8-3b96bc393b40.png",
   "alt": "Chambre apaisante au linge blanc et plaid ambré"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132506_ea10d28b-b44a-49d7-a8a5-487ee80062ce.png",
   "alt": "Cuisine équipée en chêne clair et laiton"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132547_5750ede9-0048-45a6-84af-529100f63b7f.png",
   "alt": "Salle de bain en pierre naturelle avec douche à l’italienne"
  }
 ],
 "test-naina-maroni": [
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132500_7f158c4d-533d-4bde-8997-0d414abb24cc.png",
   "alt": "Séjour et salle à manger aux tons ivoire"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132557_9dd48dd2-d607-4ca7-945e-dc69f5a6fd87.png",
   "alt": "Chambre principale ivoire et or"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132502_307929fc-cbf0-4ad2-827f-9a4528e5fee9.png",
   "alt": "Seconde chambre avec deux lits simples"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132549_0a9fe234-ba32-4772-bcba-827d361192b5.png",
   "alt": "Façade de la résidence avec parking privé"
  }
 ],
 "test-naina-apatou": [
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132551_9326b9f5-6b96-4525-a2a4-d5a5d5cb2f7f.png",
   "alt": "Terrasse couverte face au fleuve"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132503_43bdb052-2769-4ddd-bb51-f776b70d5903.png",
   "alt": "Séjour du lodge ouvert sur la forêt"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132505_396f6c32-5106-4ead-9720-616d8d2c574a.png",
   "alt": "Chambre avec lit à baldaquin et moustiquaire"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132508_4ef935d2-6fd9-4279-8fdd-50bc5d097266.png",
   "alt": "Cuisine en bois aux carreaux verts"
  }
 ],
 "test-naina-mana": [
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132548_1cd13f36-8214-42d6-ab55-1d86e4a50953.png",
   "alt": "Salon nacré ouvert sur le jardin tropical"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132552_59d7c436-1f43-4a61-a5ec-859c607c25b0.png",
   "alt": "Chambre donnant sur le jardin"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132646_cf67bef7-8652-4609-a34c-eadd651511f5.png",
   "alt": "Jardin tropical privatif et terrasse"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132642_d819635e-bd59-4faa-91c7-1ff63d99d20e.png",
   "alt": "Cuisine blanche et gris perle"
  }
 ],
 "test-naina-cayenne": [
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132648_b52c3b47-a4b8-4ef1-8c2c-13445f0de5d0.png",
   "alt": "Séjour du loft aux accents bordeaux et or"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132728_e1adb9bc-7018-4279-8f19-aa5c7ef6609c.png",
   "alt": "Chambre du loft à la tête de lit bordeaux"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132731_be2e2567-6879-44bd-bc43-ad95370cfeaf.png",
   "alt": "Balcon avec vue sur les toits de Cayenne"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132728_6a8db641-27a9-47b7-8cf4-f0f6edc25686.png",
   "alt": "Espace de travail élégant"
  }
 ],
 "test-naina-kourou": [
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132641_203c5e60-8018-4506-b400-5cdf33ec506d.png",
   "alt": "Villa contemporaine et sa piscine privée"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132640_a324578e-7791-4973-9610-135594220b8a.png",
   "alt": "Séjour au canapé bleu saphir ouvert sur la piscine"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132648_a5819610-1677-4109-a1a4-80ef0067e08b.png",
   "alt": "Chambre principale à la tête de lit bleu saphir"
  },
  {
   "url": "https://d8j0ntlcm91z4.cloudfront.net/user_3GdqoLDWAvPkSx7XyoFMj0U6Ao2/hf_20261209_132644_a9007560-ce36-4a6a-8db8-8db4d1d7e5c6.png",
   "alt": "Salle de bain à double vasque"
  }
 ]
};

for (const [slug, list] of Object.entries(photos)) {
  if (!slug.startsWith('test-')) throw new Error('Logement non test refusé : ' + slug);
  const { data: prop, error } = await db.from('properties').select('id,name').eq('slug', slug).single();
  if (error || !prop) { console.error('Introuvable :', slug); continue; }
  const { count } = await db.from('property_images').select('id', { count: 'exact', head: true }).eq('property_id', prop.id);
  if (count) { console.log('Déjà des photos, ignoré :', prop.name); continue; }
  for (const [position, photo] of list.entries()) {
    const res = await fetch(photo.url);
    if (!res.ok) throw new Error('Téléchargement impossible : ' + photo.url);
    const webp = await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const path = `${prop.id}/${randomUUID()}.webp`;
    const up = await db.storage.from('property-photos').upload(path, webp, { contentType: 'image/webp', upsert: false });
    if (up.error) throw up.error;
    const ins = await db.from('property_images').insert({ property_id: prop.id, storage_path: path, alt: photo.alt, position });
    if (ins.error) throw ins.error;
  }
  console.log('✓', prop.name, '—', list.length, 'photos');
}
console.log('Terminé.');
