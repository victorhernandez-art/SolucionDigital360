import crypto from 'node:crypto';

const AUTH_SALT = 'sd360-admin-auth-v1:';
const DEFAULT_ADMIN_HASH_HEX =
  'd3a031ed989e034a14bbfd59eec5856dd5fd76ef84c9092c473851d7f46dc901';

/**
 * Valida la clave de administrador del panel /admin/metricas sin almacenar
 * la contraseña en texto plano dentro del repositorio.
 * Si el servidor define `METRICS_ADMIN_KEY` en variables de entorno, tiene prioridad.
 */
export function isValidAdminKey(providedKey: string | null | undefined): boolean {
  if (!providedKey || typeof providedKey !== 'string') {
    return false;
  }

  const envKey = process.env.METRICS_ADMIN_KEY?.trim();
  if (envKey) {
    const a = crypto.createHash('sha256').update(providedKey).digest();
    const b = crypto.createHash('sha256').update(envKey).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const candidateHash = crypto
    .createHash('sha256')
    .update(AUTH_SALT + providedKey)
    .digest();
  const expectedHash = Buffer.from(DEFAULT_ADMIN_HASH_HEX, 'hex');
  return (
    candidateHash.length === expectedHash.length &&
    crypto.timingSafeEqual(candidateHash, expectedHash)
  );
}
