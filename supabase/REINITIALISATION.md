# Réinitialisation du mot de passe

Le site contient désormais `/admin/mot-de-passe-oublie` et `/admin/nouveau-mot-de-passe`. La session du lien est vérifiée par Supabase avant de permettre la mise à jour. Aucune attribution du rôle administrateur n'est effectuée par ce parcours.

## Configuration locale dans Supabase

Dans Authentication > URL Configuration :

- Site URL : `http://127.0.0.1:3000`
- Ajouter à Redirect URLs : `http://127.0.0.1:3000/admin/nouveau-mot-de-passe`

Dans Authentication > Emails > Reset Password, copier le contenu de `reset-password-email.html` et enregistrer. Ce modèle envoie directement le code à la page de modification, où le serveur le valide avec `verifyOtp` (type recovery). Il ne dépend pas du cookie PKCE du navigateur ayant demandé le lien. Site URL doit être l’origine seule, sans chemin et sans barre oblique finale. Ces réglages ne sont pas appliqués automatiquement au projet distant. Ne pas remplacer un réglage de production ou partagé avec une autre application sans vérifier ce contexte.

Demander un nouvel e-mail après enregistrement : les anciens e-mails ne changent pas. Pour le site local, ouvrir le lien sur le Mac exécutant le serveur. Ne jamais remplacer le lien par la simple adresse de la page : le paramètre TokenHash est indispensable. En production, Site URL devra être l’origine HTTPS du site déployé.

Dans la configuration serveur locale, `AUTH_PASSWORD_REDIRECT_URL` pointe sur cette même page. En production, remplacer l'URL locale par l'URL HTTPS du site réellement déployé et l'autoriser dans Supabase.

Demander un nouveau lien depuis la page Mot de passe oublié, puis l'ouvrir dans le même navigateur sur le Mac qui fait tourner le site local. Les liens PKCE dépendent du cookie établi lors de la demande. Les liens envoyés par le tableau de bord et contenant les jetons dans le fragment sont aussi pris en charge : l'accueil les dirige vers la page de nouveau mot de passe, qui les transmet exclusivement à l'action serveur du même site et les retire de la barre d'adresse.

Les liens expirés ou déjà consommés affichent un message et permettent une nouvelle demande. La confirmation du mot de passe est vérifiée côté serveur, minimum 12 caractères, puis Supabase valide sa propre politique. Après succès la session est fermée et l'utilisateur se reconnecte.

Ne pas communiquer les liens de récupération ni les mots de passe au développeur ou dans un chat. Aucun e-mail n'a été envoyé pendant la réalisation. Le changement réel du mot de passe reste à effectuer par l'utilisateur, après vérification de la configuration distante. La compilation ne constitue pas une validation de bout en bout de la délivrabilité SMTP.
