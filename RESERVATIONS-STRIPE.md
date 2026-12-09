# Réservation Stripe — préparation en mode test

## Ce qui est livré

- `/reservation/[slug]` : dates, voyageurs, devis serveur, coordonnées, choix intégral/acompte, redirection vers Stripe Checkout hébergé.
- Administration > Paramètres : activer l’acompte et définir le seuil de nuits. Par défaut désactivé, sans seuil imposé.
- Acompte : 50 % du prix réel des nuits (tarifs saisonniers compris), arrondi au centime supérieur. Le solde et le ménage sont réglés sur place. Le paiement intégral comprend le ménage.
- `/api/stripe/webhook` : vérification de signature sur le corps brut ; confirmation idempotente après paiement vérifié, expiration après événement Stripe signé.
- `/reservation/confirmation` : état réel enregistré, sans confirmation à partir de paramètres d’URL. Les coordonnées ne sont jamais publiques.
- Administration > Réservations : coordonnées, montant payé/attendu et solde sur place.

## Configuration à terminer par le propriétaire

1. Dans Supabase SQL Editor, exécuter `supabase/migrations/202610080003_reservations.sql` après les migrations 001 et 002. Cette migration est testée dans PostgreSQL local, mais n’a pas été appliquée au projet distant par l’assistant.
2. Dans `.env.local`, saisir en privé `SUPABASE_SERVICE_ROLE_KEY` (clé serveur Supabase), sans jamais la coller dans le chat ou la préfixer par `NEXT_PUBLIC_`. Cette clé contourne les règles de sécurité et ne doit être utilisée que par le serveur.
3. Garder la nouvelle `STRIPE_SECRET_KEY` de test déjà renseignée. Stripe Checkout hébergé n’utilise pas la clé publique dans ce parcours.
4. Installer puis connecter la CLI officielle Stripe sur le Mac, sous le compte du propriétaire. Lancer :

   ```sh
   stripe listen --events checkout.session.completed,checkout.session.expired,checkout.session.async_payment_succeeded --forward-to http://127.0.0.1:3000/api/stripe/webhook
   ```

5. Reporter le secret `whsec_…` affiché par la CLI dans `STRIPE_WEBHOOK_SECRET`, en privé. Le secret de la CLI n’est pas celui d’un autre endpoint Stripe. Garder l’écoute active pendant les tests.
6. Définir `BOOKING_SITE_URL=http://127.0.0.1:3000`. Après configuration seulement, définir `BOOKING_CHECKOUT_ENABLED=true` puis redémarrer le serveur local.
7. Effectuer un paiement de test et vérifier le statut en administration. Tester aussi le refus, l’abandon, l’expiration, le paiement intégral, l’acompte et la répétition d’un webhook. Ne pas utiliser de vraie carte pendant les tests.

## Disponibilités et reprises

La création verrouille le logement en base, recalcule le prix et compare le montant au devis affiché. Un identifiant de demande empêche de dupliquer le même envoi, et Stripe reçoit une clé d’idempotence stable. Le paiement est limité aux cartes ; les moyens de paiement différés ne sont pas ouverts.

La session Stripe expire après une heure. Le blocage en base n’est libéré qu’après la réception de l’événement d’expiration signé. Il reste donc actif si la CLI est arrêtée ou si Stripe n’arrive pas à livrer l’événement : c’est volontaire pour éviter une double vente après un paiement dont la notification arrive en retard.

Un échec réseau entre la création du brouillon et celle de Stripe peut également laisser un blocage en attente. Ne jamais effacer/libérer ces dates sans vérifier Stripe. Une réconciliation automatique et des alertes opérationnelles restent à mettre en place avant production ; vérifier les sessions et relivrer les événements depuis Stripe en cas de panne. Ne pas rejouer une création de session vieille de plus de 24 heures.

## Limites avant ouverture réelle

Le code refuse volontairement les clés et événements de paiement réels. Pas d’ouverture à la production tant que les tests Stripe de bout en bout ne sont pas validés. Restent également à valider : protection anti-abus des demandes, réconciliation programmée, politiques commerciales/annulation/taxes et mentions de confidentialité, e-mail de confirmation du séjour, remboursement et encaissement du solde sur place. Ne pas présenter cette livraison comme une réservation commerciale opérationnelle.

Les textes de règlement existants sont affichés et acceptés avant paiement ; ils ne remplacent pas des conditions commerciales validées. Aucun nouveau texte juridique n’est inventé ici.

## Vérifications locales

`npm run build`

`node --experimental-strip-types --test tests/booking.test.mjs tests/booking-database.test.mjs`

La base de test est éphémère en mémoire. Les tests ne créent aucun appartement, client ou paiement sur Supabase/Stripe.

Références : https://docs.stripe.com/checkout/fulfillment et https://docs.stripe.com/api/checkout/sessions/create
