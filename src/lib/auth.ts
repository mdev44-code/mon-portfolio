import "server-only";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  signSession,
  verifySession,
} from "@/lib/session";

export async function createSession() {
  const token = await signSession();
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true, // inaccessible au JS → protège du vol via XSS
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", // le cookie n'est jamais envoyé en cross-site (anti-CSRF)
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSession(): Promise<{ role: string } | null> {
  const cookieStore = await cookies();
  const payload = await verifySession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!payload) return null;
  return { role: (payload.role as string) ?? "admin" };
}

export async function isAuthenticated(): Promise<boolean> {
  return (await getSession()) !== null;
}

/**
 * Vérifie le mot de passe admin.
 * - Chemin recommandé : `ADMIN_PASSWORD_HASH` = hash bcrypt (jamais le mot de
 *   passe en clair). La comparaison bcrypt est lente par nature → ralentit le
 *   brute-force.
 * - Repli développement : `ADMIN_PASSWORD` en clair, comparé à temps constant.
 * Aucun secret n'est jamais écrit en dur : tout vient de l'environnement.
 */
export async function verifyPassword(input: string): Promise<boolean> {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) {
    try {
      return await bcrypt.compare(input, hash);
    } catch {
      return false;
    }
  }

  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  return timingSafeEqual(input, expected);
}

/** Comparaison à temps constant (évite les attaques temporelles). */
function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ba = enc.encode(a);
  const bb = enc.encode(b);
  if (ba.length !== bb.length) return false;
  let mismatch = 0;
  for (let i = 0; i < ba.length; i++) mismatch |= ba[i] ^ bb[i];
  return mismatch === 0;
}
