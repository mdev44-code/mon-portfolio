"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createSession, destroySession, verifyPassword } from "@/lib/auth";
import {
  checkLoginAllowed,
  registerLoginFailure,
  clearLoginAttempts,
} from "@/lib/rate-limit";

export type LoginState = { error?: string };

async function clientIp(): Promise<string> {
  const h = await headers();
  const xff = h.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return h.get("x-real-ip") ?? "unknown";
}

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const ip = await clientIp();

  // 1) Anti-brute-force : blocage après trop d'échecs.
  const gate = checkLoginAllowed(ip);
  if (!gate.allowed) {
    const min = Math.max(1, Math.ceil(gate.retryAfter / 60));
    return { error: `Trop de tentatives. Réessayez dans ${min} min.` };
  }

  const password = String(formData.get("password") || "");
  const ok = await verifyPassword(password);

  if (!ok) {
    registerLoginFailure(ip);
    // Journalisation de la tentative échouée (monitoring / détection).
    console.warn(
      `[auth] Échec de connexion admin — ip=${ip} — ${new Date().toISOString()}`
    );
    // Message volontairement générique (pas d'indice pour l'attaquant).
    return { error: "Identifiants invalides." };
  }

  clearLoginAttempts(ip);
  console.info(
    `[auth] Connexion admin réussie — ip=${ip} — ${new Date().toISOString()}`
  );
  await createSession();
  redirect("/md-confidential");
}

export async function logout() {
  await destroySession();
  redirect("/md-confidential/login");
}
