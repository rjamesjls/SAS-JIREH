# Affichage, mouvement et suivi financier

## Audit ciblé

L’administration affichait les appartements dans un tableau sans photographies. Le catalogue public disposait d’images mais n’offrait pas de choix d’affichage. Le tableau de bord n’avait pas de synthèse financière et annonçait encore l’absence de paiement. Les pages n’avaient pas d’animation d’entrée commune.

## Composant : PropertyDisplay

### Problème et modèle existant
Réutiliser PropertyCard et la couverture Supabase plutôt que créer deux rendus dont les informations divergent.

### API et variantes
- `children` : les cartes rendues côté serveur, sans exposer d’informations privées supplémentaires.
- `storageKey` : préférence séparée pour le catalogue et l’administration.
- Cartes par défaut, grille adaptative de trois, deux puis une colonne.
- Liste : photographie à gauche, informations à droite, y compris sur petit écran.

### États et accessibilité
Boutons natifs avec `aria-pressed`, groupe nommé, utilisables au clavier. Préférence facultative mémorisée en stockage local. Le site fonctionne si ce stockage est indisponible. Photo absente ou en erreur : message explicite, sans image de logement inventée.

## Mouvement

Tokens : `--motion-fast` 180 ms, `--motion-medium` 380 ms, `--motion-ease`. Réutilisation des couleurs, bordures et ombres existantes.

Animation d’entrée à chaque changement de chemin, sans réinitialiser les formulaires ni les sessions. Survol des boutons, cartes et navigation ; apparition légèrement décalée des cartes. Aucune attente artificielle de navigation. Le contenu reste visible sans JavaScript. `prefers-reduced-motion` supprime les animations et déplacements.

## Finances

Page protégée `/admin/finances`. Synthèse et prochains séjours sur `/admin`. Lecture paginée pour éviter la limite implicite Supabase de 1 000 lignes.

- Paiement enregistré uniquement si `paid_at` est renseigné et `due_now` est valide.
- Sessions `cs_test_` séparées des sessions `cs_live_` ; sessions non reconnues non assimilées au réel.
- Solde sur place affiché comme prévu, pas comme encaissé ; uniquement pour les réservations confirmées.
- Montants bruts : frais Stripe, remboursements et encaissements manuels non synchronisés. Ne pas les présenter comme trésorerie ou bénéfice.
- Filtre mensuel en Europe/Paris sur paiement, ou création pour les réservations non payées.
- Aucune migration ni modification des réservations existantes pour cette évolution.

Vérification métier : `node --experimental-strip-types --test tests/finance.test.mjs`.
