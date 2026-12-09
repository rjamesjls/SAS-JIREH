export function recoveryError(code?: string): string {
  if (code === 'otp_expired') return 'Supabase a refusé ce lien : il a expiré ou a déjà été utilisé. Ouvrez le dernier e-mail reçu ou demandez un nouveau lien.';
  if (['flow_state_not_found', 'flow_state_expired', 'bad_code_verifier', 'pkce_verifier_missing'].includes(code ?? '')) return 'La demande et le lien ne correspondent pas au même navigateur ou à la même adresse du site (localhost et 127.0.0.1 sont différents). Utilisez le lien direct du modèle de récupération configuré dans Supabase.';
  return 'Impossible de valider le lien auprès de Supabase. Réessayez depuis votre e-mail. Si le problème persiste, vérifiez le modèle Reset Password dans Supabase.';
}

export function recoveryInput(search: string, fragment: string) {
  const query = new URLSearchParams(search);
  const hash = new URLSearchParams(fragment.replace(/^#/, ''));
  if (query.has('error') || hash.has('error') || query.has('error_code') || hash.has('error_code')) {
    return { error: recoveryError(query.get('error_code') ?? hash.get('error_code') ?? undefined) };
  }
  const token = query.get('token_hash');
  if (token) {
    if (query.get('type') !== 'recovery') return { error: 'Ce lien ne correspond pas à une réinitialisation de mot de passe.' };
    return { input: { token_hash: token } };
  }
  const code = query.get('code');
  if (code) return { input: { code } };
  const access = hash.get('access_token');
  const refresh = hash.get('refresh_token');
  if (access && refresh) return { input: { access_token: access, refresh_token: refresh } };
  return { input: {} };
}
