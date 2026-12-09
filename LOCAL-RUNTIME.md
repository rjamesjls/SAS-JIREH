# Reprise du serveur local — 9 octobre 2026

Le dossier Documents présentait de nombreux fichiers `compressed,dataless`. Leur lecture bloquait le démarrage et ils redevenaient indisponibles après récupération.

Le site fonctionne actuellement depuis une **copie temporaire locale** :

`/private/tmp/sas-jireh-local.7QyMWK`

Adresse : http://127.0.0.1:3000

Le projet original reste dans ce dossier. Les anciens dossiers de dépendances et de cache sont conservés sous `node_modules.cloud-backup-20261009` et `.next.cloud-backup-20261009` ; aucune donnée Supabase n'a été modifiée. La copie utilise les mêmes variables privées, sans les publier (fichier .env.local protégé).

Vérifications dans la copie : contrôle TypeScript réussi ; accueil, catalogue et réservation appartement-naina-a343045e répondent HTTP 200.

Cette copie n'est pas un nouvel emplacement définitif : macOS peut nettoyer les dossiers temporaires. Avant de poursuivre le développement durablement, choisir avec l'utilisateur un dossier local non synchronisé, y transférer le projet, puis travailler dans cet emplacement unique. Ne pas modifier simultanément les deux copies. La configuration des paiements conserve l'adresse locale d'origine.
