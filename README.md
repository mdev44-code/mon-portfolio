# Portfolio — Mamadou Madina DIALLO

Portfolio de développeur **full-stack** avec un dashboard d'administration : le contenu du site
(profil, projets, compétences, expériences, formations, services, sections) est géré depuis une
interface protégée par mot de passe, sans toucher au code.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (style Base UI `base-nova`)
- **motion** (framer-motion) pour les animations
- **Prisma** + **SQLite** (base de données du contenu)
- **next-themes** — modes clair / sombre
- Auth admin par cookie de session signé (`jose`)

## Fonctionnalités

### Site public
- Fond animé (grille bleutée + rayons lumineux + halos), décliné en clair/sombre
- Hero avec **titre à mots animés** (composant `TextRotate`)
- Sections : À propos, Compétences, Expériences, Projets, Services, Formations & Certifications, Contact
- Bouton de **téléchargement du CV**
- Formulaire de contact (les messages sont stockés et consultables dans le dashboard)
- 100 % responsive

### Dashboard admin (`/md-confidential`)
- **Profil & Hero** : nom, titre, bio, réseaux, mots animés du hero, lien du CV…
- **Sections** : activer / désactiver, **réordonner par glisser-déposer**, renommer.
  Le Hero est fixe et toujours en premier.
- **CRUD complet** : projets, compétences, expériences, formations/certifications, services
- **Messages** reçus via le formulaire de contact (lu/non lu, suppression, réponse)

Une section n'apparaît sur le site que si elle est **activée** *et* qu'elle contient du contenu.

## Démarrage

```bash
npm install
npx prisma db push   # crée la base SQLite
npm run db:seed      # remplit avec les données du CV
npm run dev
```

Site : http://localhost:3000 · Dashboard : http://localhost:3000/md-confidential

> ⚠️ La route d'administration est volontairement discrète et n'est **jamais
> exposée** sur le site public. Gardez ce dépôt **privé**.

### Variables d'environnement (`.env`)

```env
DATABASE_URL="file:./dev.db"
# Hash bcrypt du mot de passe (jamais en clair). $ échappés en \$.
ADMIN_PASSWORD_HASH="\$2b\$12\$....."
# Secret de session (min. 32 caractères, obligatoire en production).
AUTH_SECRET="..."
```

> Générer le hash du mot de passe :
> ```bash
> node -e "console.log(require('bcryptjs').hashSync('MON_MDP',12))"
> ```
> Générer un `AUTH_SECRET` :
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### Sécurité

Couches en place (voir `src/lib/session.ts`, `src/lib/auth.ts`,
`src/lib/rate-limit.ts`, `src/proxy.ts`, `next.config.ts`) :

- **Secrets uniquement via `.env`** — aucun secret en dur ; mot de passe stocké
  en **hash bcrypt** ; `AUTH_SECRET` requis (l'app refuse de démarrer en prod s'il
  manque ou est trop court).
- **Session JWT durcie** — HS256 (algorithme épinglé), expiration courte (8 h),
  cookie `httpOnly` + `SameSite=Strict` + `Secure` + préfixe `__Host-` en prod.
- **Anti-brute-force** — limitation par IP (5 essais / 15 min puis blocage) et
  journalisation des tentatives.
- **Proxy edge** (`proxy.ts`) — barrière d'authentification avant le rendu des
  pages admin + `X-Robots-Tag: noindex` (défense en profondeur).
- **En-têtes HTTP** — CSP, HSTS (prod), `X-Frame-Options: DENY`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, suppression de `X-Powered-By`.
- **Contrôle d'accès serveur** — chaque server action revalide la session
  (`requireAuth`) ; les requêtes passent par Prisma (requêtes paramétrées).

> Pensez aussi à `npm audit` régulièrement et à garder les dépendances à jour.

## Scripts

| Script | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (génère Prisma + Next) |
| `npm run db:push` | Applique le schéma à la base |
| `npm run db:seed` | Insère les données de départ (CV) |
| `npm run db:studio` | Ouvre Prisma Studio (éditeur de base) |

## Remplacer le CV

Déposez votre PDF dans `public/cv/` puis, dans le dashboard **Profil**, renseignez
son chemin dans « Lien du CV » (ex. `/cv/mon-cv.pdf`).

## Déploiement sur Vercel

SQLite ne persiste pas les écritures sur l'hébergement serverless de Vercel. Pour la
production, utilisez une base **PostgreSQL** (Neon, Supabase…) :

1. Dans `prisma/schema.prisma`, remplacez `provider = "sqlite"` par `provider = "postgresql"`.
2. Définissez `DATABASE_URL` (chaîne Postgres), `ADMIN_PASSWORD_HASH` et `AUTH_SECRET` dans les
   variables d'environnement Vercel.
3. `npx prisma db push` puis `npm run db:seed` sur la base de production.

## Structure

```
src/
  app/
    page.tsx                # site public (assemble les sections)
    admin/
      login/                # connexion
      (dashboard)/          # dashboard protégé (profil, sections, projets…)
  components/
    site/                   # composants du site public (hero, sections, fond animé)
    admin/                  # composants du dashboard (crud, sections-manager…)
    ui/                     # shadcn/ui + text-rotate
  lib/
    db.ts                   # client Prisma
    auth.ts                 # sessions
    data.ts                 # lecture des données
    actions/                # server actions (auth, contact, CRUD admin)
prisma/
  schema.prisma            # modèle de données
  seed.ts                  # données de départ
```
