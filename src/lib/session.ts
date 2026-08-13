// Configuration et primitives de session — SANS dépendance Node/serveur,
// afin d'être utilisable aussi bien côté serveur (auth.ts) que dans le
// Proxy (runtime edge). Ne jamais importer next/headers ou "server-only" ici.
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// Nom du cookie de session. En production on utilise le préfixe `__Host-`
// (exige Secure + Path=/ + pas de Domain) : le navigateur refuse alors toute
// écriture depuis un sous-domaine ou une connexion non chiffrée.
export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-psid" : "psid";

// Durée de vie courte de la session admin (défense contre le vol de cookie).
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 heures (en secondes)
const SESSION_TTL = "8h";

/**
 * Clé de signature dérivée de AUTH_SECRET (jamais en dur).
 * En production, échoue immédiatement si le secret est absent ou trop court.
 */
function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "AUTH_SECRET manquant ou trop court (min. 32 caractères). Définissez-le dans .env."
      );
    }
    // Repli de développement uniquement — n'est jamais utilisé en production.
    return new TextEncoder().encode("dev-insecure-secret-change-me-32chars!!");
  }
  return new TextEncoder().encode(secret);
}

/** Signe un JWT de session admin (HS256, expiration courte). */
export async function signSession(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("admin")
    .setIssuedAt()
    .setExpirationTime(SESSION_TTL)
    .sign(secretKey());
}

/**
 * Vérifie un JWT de session. L'algorithme est épinglé à HS256 pour éviter
 * l'attaque « alg:none » / confusion d'algorithme.
 */
export async function verifySession(
  token: string | undefined | null
): Promise<JWTPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      algorithms: ["HS256"],
    });
    return payload;
  } catch {
    return null;
  }
}
