export function passwordEmailError(code?:string,status?:number):string {
 switch(code){
 case 'over_email_send_rate_limit': return 'Supabase a atteint sa limite d’envoi d’e-mails. Patientez avant une nouvelle demande. Avec le service e-mail par défaut, la limite du projet est de 2 e-mails par heure. [over_email_send_rate_limit]';
 case 'over_request_rate_limit': return 'Trop de demandes ont été effectuées. Patientez avant de réessayer. [over_request_rate_limit]';
 case 'email_address_not_authorized': return 'Le service e-mail par défaut de Supabase n’autorise pas cette adresse. Le propriétaire doit configurer un service SMTP pour envoyer les e-mails de réinitialisation. [email_address_not_authorized]';
 case 'email_provider_disabled': return 'La connexion par e-mail est désactivée dans Supabase. Activez le fournisseur Email dans Authentication. [email_provider_disabled]';
 case 'captcha_failed': return 'Supabase exige une vérification CAPTCHA qui n’est pas encore intégrée à ce formulaire. [captcha_failed]';
 case 'unexpected_failure': return 'Supabase n’a pas pu envoyer l’e-mail. Consultez les journaux Authentication pour vérifier le service d’envoi et le modèle Reset Password. [unexpected_failure]';
 default:return status===429?'Supabase limite temporairement les demandes. Patientez avant de réessayer. [HTTP 429]':'La demande a échoué côté authentification. Consultez les journaux Authentication de Supabase pour identifier la cause.';
 }
}
