import "server-only";

// Limiteur de débit en mémoire (anti-brute-force sur le login).
// NOTE : l'état est par-instance. Suffisant en dev et pour un déploiement
// mono-instance. En production multi-instances (serverless scalé), remonter
// ce compteur dans un store partagé (Upstash Redis, etc.).

type Entry = { count: number; first: number; blockedUntil?: number };

const store = new Map<string, Entry>();

const WINDOW_MS = 15 * 60 * 1000; // fenêtre d'observation : 15 min
const MAX_ATTEMPTS = 5; // tentatives échouées tolérées dans la fenêtre
const BLOCK_MS = 15 * 60 * 1000; // durée de blocage après dépassement
const MAX_KEYS = 5000; // garde-fou mémoire

function prune(now: number) {
  if (store.size < MAX_KEYS) return;
  for (const [key, e] of store) {
    const expired = now - e.first > WINDOW_MS && (!e.blockedUntil || e.blockedUntil < now);
    if (expired) store.delete(key);
  }
}

/** Indique si une nouvelle tentative est autorisée pour cette clé (IP). */
export function checkLoginAllowed(key: string): {
  allowed: boolean;
  retryAfter: number;
} {
  const now = Date.now();
  const e = store.get(key);
  if (e?.blockedUntil && e.blockedUntil > now) {
    return { allowed: false, retryAfter: Math.ceil((e.blockedUntil - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

/** Enregistre un échec ; déclenche un blocage au-delà du seuil. */
export function registerLoginFailure(key: string): void {
  const now = Date.now();
  prune(now);
  let e = store.get(key);
  if (!e || now - e.first > WINDOW_MS) e = { count: 0, first: now };
  e.count += 1;
  if (e.count >= MAX_ATTEMPTS) e.blockedUntil = now + BLOCK_MS;
  store.set(key, e);
}

/** Réinitialise le compteur après une connexion réussie. */
export function clearLoginAttempts(key: string): void {
  store.delete(key);
}
