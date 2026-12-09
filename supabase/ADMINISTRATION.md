# Administration SAS JIREH

## Activation initiale par le propriétaire

1. Dans SQL Editor, exécuter une fois `migrations/202610080002_administration.sql`. La première migration a déjà été appliquée : ne pas la rejouer.
2. Dans Authentication > Users, créer le compte `admin@sasjireh.com` avec un mot de passe fort choisi directement dans Supabase (ne pas le communiquer dans le chat). S'il existe déjà, ne pas le recréer. Confirmer l'adresse avec les options de votre projet.
3. Exécuter `activer-administrateur.sql`. Il attribue le rôle uniquement au compte existant portant cette adresse. Il ne crée aucun compte et n'envoie aucun e-mail.
4. Ouvrir `/admin/connexion` sur le site local et se connecter.

Le script d'activation donne accès à toutes les données administratives du site. Il doit être exécuté uniquement par le propriétaire pour le compte fourni. Aucun utilisateur ne peut s'auto-attribuer le rôle via le site.

## Fonctionnalités

- Connexion Supabase par mot de passe, cookies HttpOnly, renouvellement de session, déconnexion.
- Contrôle `getUser()` et rôle `profiles.admin` côté serveur dans chaque page protégée et chaque action ; les RLS restent une seconde barrière.
- Tableau de bord réel, recherche et filtres d'appartements.
- Création/modification, brouillon/publication/masquage, équipements, capacités, horaires, prix et frais.
- Adresse exacte et notes privées dans le schéma privé, via fonctions vérifiant le rôle.
- Import de photos : limite 10 Mo, décodage réel, limite de pixels, conversion WebP, retrait des métadonnées, descriptions alternatives et classement par position.
- Calendrier mensuel par logement, dates bloquées, options actives et réservations confirmées.
- Ajout/retrait de tarifs saisonniers et de blocages avec confirmation dans l'interface.
- Consultation des réservations et modification de notes. Aucun faux statut de paiement : ce suivi n'est pas encore connecté.
- Journal SQL automatique des créations, modifications et suppressions, sans copie de données personnelles ni contenu des notes.

La galerie publique respecte le classement par position. Pour choisir une couverture, lui donner la position 0 et déplacer les autres positions si nécessaire. Les images sont publiquement accessibles dans le bucket : ne jamais y envoyer des documents privés. La suppression définitive des photos n'est pas proposée dans cette tranche.

## Protections et limites

Les formulaires passent par des Server Actions avec vérification d'origine Next.js et contrôle d'autorisation pour chaque mutation. Les entrées sont validées côté serveur ; le formulaire appartement utilise aussi React Hook Form et Zod côté client. Aucune clé service_role n'est utilisée. Les sessions ne sont pas placées dans le stockage local du navigateur. Supabase gère les limitations de tentatives d'authentification ; vérifier la configuration de protection contre la force brute avant publication.

La migration ajoute des verrous par appartement pour protéger les modifications de dates contre les chevauchements de tarifs, blocages et réservations actives. Ce socle ne remplace pas le futur parcours transactionnel de réservation, calcul du devis, expiration et paiement signé. Ces parcours restent fermés.

Les tests de compilation, de validation et de refus d'accès anonyme sont effectués localement. Une vérification réelle des écritures, des photos et des renouvellements de session sera nécessaire après activation du compte et exécution de la migration. Aucune donnée fictive ni compte de test n'est ajouté à votre projet.

## Parcours de vérification après activation

Créer le premier vrai appartement en brouillon, enregistrer, recharger et vérifier la persistance. Ajouter ses vraies photos et contrôler ordre/description. Renseigner adresse privée et notes ; vérifier leur absence du site public. Ajouter une période tarifaire et un blocage, vérifier le calendrier et la recherche publique. Publier uniquement après relecture. Vérifier le journal. Se déconnecter et confirmer que les pages admin redirigent vers la connexion.

La mise en production, l'envoi d'e-mails, les accès GitHub/Hostinger et Stripe n'ont pas été modifiés.
