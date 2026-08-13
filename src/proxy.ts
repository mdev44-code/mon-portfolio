import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

const ADMIN_ROOT = "/md-confidential";

// Empêche l'indexation de tout l'espace admin par les moteurs de recherche.
function noIndex(res: NextResponse): NextResponse {
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return res;
}

/**
 * Proxy (ex-middleware, Next 16) — barrière d'authentification en amont du
 * rendu des pages admin. C'est une couche de défense en profondeur : les
 * layouts et les server actions revalident déjà la session côté serveur.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === `${ADMIN_ROOT}/login`;

  const session = await verifySession(
    request.cookies.get(SESSION_COOKIE)?.value
  );

  // Pas de session valide → renvoi vers le login (sauf déjà sur le login).
  if (!isLogin && !session) {
    const url = request.nextUrl.clone();
    url.pathname = `${ADMIN_ROOT}/login`;
    return noIndex(NextResponse.redirect(url));
  }

  // Déjà authentifié et sur le login → renvoi vers le tableau de bord.
  if (isLogin && session) {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_ROOT;
    return noIndex(NextResponse.redirect(url));
  }

  return noIndex(NextResponse.next());
}

export const config = {
  matcher: ["/md-confidential/:path*"],
};
