# SAS JIREH — site réel en construction

Next.js App Router, React et TypeScript strict. Identité officielle bordeaux et or, accueil responsive, catalogue, filtres et fiches détaillées alimentés exclusivement par Supabase. Aucun logement, tarif ou avis fictif. Les anciennes illustrations ne sont plus utilisées.

## Démarrage local

Node.js 22.9+ ou LTS compatible, puis :

```sh
npm ci
cp .env.example .env.local
# Renseigner l'URL et la clé publique Supabase dans .env.local.
npm run dev
```

Ne pas écraser le `.env.local` déjà configuré sur ce poste. Il est ignoré par Git et exclu des archives livrables. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` est prioritaire ; la clé anon historique est également acceptée. Aucune clé de service n'est requise pour le catalogue.

```sh
npm run build
npm run typecheck
npm start
```

L'aperçu est accessible à l'adresse affichée tant que le serveur local reste lancé. Un arrêt du serveur rend l'adresse inaccessible ; le relancer avec `npm run dev`.

## Connexion et base

Projet : `https://reujyogkflclqymcnnrm.supabase.co`.

La première migration a été appliquée par le propriétaire le 8 octobre 2026. Les tables publiques et la fonction de disponibilités répondent ; les réservations, profils et blocages sont refusés à la clé anonyme. Le catalogue est vide, sans logement fictif.

L'administration est maintenant implémentée. Lire `supabase/ADMINISTRATION.md` pour exécuter la **deuxième migration** puis activer `admin@sasjireh.com`. Cette nouvelle migration et l'activation du compte restent à effectuer ; ne pas rejouer la première migration.

Le catalogue distingue une erreur de connexion d'une liste réellement vide. Il n'invente aucun résultat en cas d'erreur. Les lectures sont côté serveur avec la clé publique et les règles RLS, sans clé de service et sans cache de disponibilité.

## Fonctionnalités présentes

- Accueil, navigation et identité officielle ; contact e-mail.
- `/appartements` : dates, voyageurs/capacité, localisation, équipement, plafond du tarif de base par nuit ; paramètres conservés dans l'URL.
- Recherche des dates par fonction SQL : blocs, réservations confirmées, options non expirées et durée minimale. Aucun séjour n'est réservé par cette lecture.
- `/appartements/[slug]` : descriptif, capacités, équipements, règles, horaires, localisation publique, tarifs de base et ménage, galerie agrandissable, contact et logements similaires.
- États vide, indisponible, chargement et logement introuvable.
- Métadonnées distinctes et URLs canoniques. `noindex` conservé jusqu'à la validation de mise en ligne.
- Photos réelles issues exclusivement du bucket Supabase prévu ; emplacement neutre en absence de photo.

Le filtre de prix utilise le tarif de base et ne représente pas encore un devis saisonnier. Les dates sélectionnées ne déclenchent aucune réservation. La fiche permet une demande par e-mail, pas un paiement.

## Structure

`src/app` : pages et styles. `src/components` : interfaces réutilisables. `src/data/properties.ts` : types métier sans données fictives. `src/lib/catalogue.ts` : accès serveur Supabase. `supabase` : migration et documentation. `public/brand` : logos officiels, copies originales et dérivés recadrés sans redessin.

## Hostinger / GitHub

Aucun déploiement ou dépôt distant n'a été créé. Le projet reste compatible avec Node.js standard, sans service exclusif Vercel.

Après validation, créer un dépôt GitHub privé et configurer l'hébergement avec `npm ci`, `npm run build` et `npm exec next start -- --hostname 0.0.0.0 --port PORT_ATTRIBUE`. Remplacer le port selon l'offre Hostinger et configurer HTTPS. Le mode `standalone` est aussi activé : distribuer `.next/standalone`, copier `public` et `.next/static` aux chemins correspondants, puis lancer `node server.js` avec `PORT` et `HOSTNAME=0.0.0.0`.

Ne jamais publier `.env.local` ni les clés secrètes. Les secrets Supabase/Stripe futurs devront rester exclusivement côté serveur.

## À terminer avant exploitation

- Appliquer et tester les politiques SQL sur le projet ; renseigner les véritables logements et photographies.
- Activer et vérifier l'administration livrée : `/admin/connexion`, tableau de bord, appartements, photos, calendrier, tarifs, réservations et journal. Les mots de passe sont choisis dans Supabase, jamais dans le code.
- Compléter les migrations voyageurs/paiements/contact/audit/iCal et la réservation transactionnelle avec gestion des conflits et expirations.
- Ajouter calendrier visuel, devis saisonnier, conditions, informations légales, formulaire contact, FAQ et pages éditoriales.
- Préparer Stripe test, webhook signé et e-mails ; aucun paiement réel sans validation explicite.
- Finaliser tests de sécurité, accessibilité et parcours avec les données réelles ; sitemap et données structurées avant ouverture.

Les refus d'accès anonyme aux routes administratives ont été vérifiés. Les tests de validation s'exécutent avec `node --experimental-strip-types --test tests/admin-validation.test.mjs`. Le parcours d'écriture et les photos restent à vérifier avec le compte administrateur activé et la deuxième migration appliquée. Les originaux des logos restent intacts ; aucun logement de test n'a été créé dans Supabase.
