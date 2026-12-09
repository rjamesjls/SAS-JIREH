# Activer le catalogue réel

Le code utilise la clé publique dans `.env.local` (ignoré par Git), avec les droits anonymes limités par RLS. La clé de service n'est ni nécessaire ni utilisée pour consulter le catalogue.

## État constaté

La première migration a été appliquée et vérifiée le 8 octobre 2026 : lecture du catalogue et appel des disponibilités réussis, accès anonyme refusé aux tables privées. Aucune donnée fictive. L'administration est livrée et son activation est détaillée dans `ADMINISTRATION.md` ; sa deuxième migration reste à appliquer.

## Installation

1. Ouvrir le SQL Editor du projet `reujyogkflclqymcnnrm`.
2. Inspecter le schéma existant. La migration ne remplace ni ne supprime aucune table : tout conflit de nom provoque un rollback complet.
3. Exécuter une fois `migrations/202610080001_catalogue.sql`.
4. Vérifier le résultat, puis recharger le catalogue local.
5. Renseigner les véritables appartements dans Table Editor, d'abord avec le statut `draft`. Compléter les photos et données, puis passer à `published`.

Aucune donnée d'exemple et aucun tarif par défaut ne sont insérés. Les seules valeurs créées automatiquement concernent la configuration de stockage.

## Accès

- `properties` contient uniquement des informations publiques. Les visiteurs voient les lignes publiées.
- `property_images` expose uniquement les métadonnées des photos des logements publiés.
- `private.property_details` conserve adresses exactes et notes hors de l'API publique ; RLS administrateur.
- `profiles` est en lecture seule pour son propriétaire ; aucun utilisateur ne peut s'attribuer un rôle.
- Les écritures sur les logements, photos, tarifs et calendriers sont réservées aux profils administrateurs.
- Les réservations et les raisons de blocage ne sont jamais lisibles par les visiteurs.
- La fonction de recherche retourne uniquement des UUID de logements publiés sans blocage pour les dates demandées. Elle ne réserve rien et ne garantit pas la disponibilité lors d'une transaction ultérieure.
- Le bucket `property-photos` est public et réservé aux photos commerciales (JPEG, PNG, WebP, AVIF ; 10 Mo maximum). Ne jamais y mettre de documents privés. Un logement masqué ne révoque pas une URL publique déjà connue.

## Limites de cette tranche

La migration couvre le catalogue et ses disponibilités, pas encore l'ensemble de la plateforme. L'administration, l'authentification dans l'interface, les tables voyageurs/paiements/contact/audit/iCal, le calendrier visuel, le devis saisonnier et la réservation transactionnelle restent à réaliser. Aucune réservation publique ni confirmation ni encaissement n'est possible. Les contrôles de concurrence devront être implémentés et testés avant ouverture des écritures de réservation.

La première migration fonctionne en lecture publique. Les tests complets de rôles et d'écriture restent à effectuer avec le compte administrateur activé, avant toute publication commerciale.
