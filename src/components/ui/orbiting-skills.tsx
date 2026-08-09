"use client";

import React, { useEffect, useRef, useState, memo } from "react";
import {
  siFastapi,
  siLaravel,
  siSpring,
  siFlutter,
  siPostgresql,
  siDocker,
  siGit,
  siGithubactions,
  siAngular,
  siNodedotjs,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siPython,
  siPhp,
  siMysql,
  siMongodb,
  siRedis,
  type SimpleIcon,
} from "simple-icons";

type GlowColor = "cyan" | "purple";

export interface OrbitingSkillItem {
  label: string;
  /** slug simple-icons (ex. "react") ou nom d'outil — résolu automatiquement. */
  slug?: string | null;
}

// --- Registre des logos (slug -> icône simple-icons) ---
const ICONS: Record<string, SimpleIcon> = {
  fastapi: siFastapi,
  laravel: siLaravel,
  spring: siSpring,
  flutter: siFlutter,
  postgresql: siPostgresql,
  docker: siDocker,
  git: siGit,
  githubactions: siGithubactions,
  angular: siAngular,
  nodedotjs: siNodedotjs,
  nextdotjs: siNextdotjs,
  react: siReact,
  tailwindcss: siTailwindcss,
  typescript: siTypescript,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  css3: siCss,
  python: siPython,
  php: siPhp,
  mysql: siMysql,
  mongodb: siMongodb,
  redis: siRedis,
};

// Correspondance nom d'outil -> slug (pour piloter depuis le dashboard sans connaître les slugs)
const NAME_TO_SLUG: Record<string, string> = {
  fastapi: "fastapi",
  laravel: "laravel",
  "spring boot": "spring",
  spring: "spring",
  flutter: "flutter",
  postgresql: "postgresql",
  postgres: "postgresql",
  docker: "docker",
  "git & github": "git",
  git: "git",
  github: "git",
  "ci/cd": "githubactions",
  cicd: "githubactions",
  angular: "angular",
  "node.js": "nodedotjs",
  nodejs: "nodedotjs",
  node: "nodedotjs",
  "next.js": "nextdotjs",
  nextjs: "nextdotjs",
  react: "react",
  "react.js": "react",
  "tailwind css": "tailwindcss",
  tailwind: "tailwindcss",
  typescript: "typescript",
  javascript: "javascript",
  js: "javascript",
  html5: "html5",
  html: "html5",
  css3: "css3",
  css: "css3",
  python: "python",
  php: "php",
  mysql: "mysql",
  mongodb: "mongodb",
  redis: "redis",
};

function resolveIcon(item: OrbitingSkillItem): SimpleIcon | null {
  const bySlug = item.slug ? ICONS[item.slug.toLowerCase()] : undefined;
  if (bySlug) return bySlug;
  const key = item.label.trim().toLowerCase();
  const slug = NAME_TO_SLUG[key];
  return slug ? ICONS[slug] : null;
}

// Éclaircit les couleurs trop sombres (Angular, Next.js, GitHub…) pour la lisibilité
function iconColor(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.22 ? "#e8eaed" : `#${hex}`;
}

function monogram(label: string): string {
  return label
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// --- Icône d'une compétence ---
const SkillLogo = memo(({ item, size }: { item: OrbitingSkillItem; size: number }) => {
  const icon = resolveIcon(item);
  if (!icon) {
    return (
      <span
        className="font-heading font-bold text-slate-100"
        style={{ fontSize: size * 0.32 }}
      >
        {monogram(item.label)}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill={iconColor(icon.hex)}>
      <title>{item.label}</title>
      <path d={icon.path} />
    </svg>
  );
});
SkillLogo.displayName = "SkillLogo";

interface PlacedSkill extends OrbitingSkillItem {
  id: string;
  orbit: number;
  radius: number;
  size: number;
  speed: number;
  phase: number;
}

const OrbitingSkill = memo(
  ({ skill, angle }: { skill: PlacedSkill; angle: number }) => {
    const [hovered, setHovered] = useState(false);
    const icon = resolveIcon(skill);
    const glow = icon ? `#${icon.hex}` : "#38bdf8";
    const x = Math.cos(angle) * skill.radius;
    const y = Math.sin(angle) * skill.radius;

    return (
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: skill.size,
          height: skill.size,
          transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
          zIndex: hovered ? 30 : 10,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className={`relative flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-900/90 p-2.5 shadow-lg backdrop-blur-sm transition-transform duration-300 ${
            hovered ? "scale-125" : ""
          }`}
          style={{
            boxShadow: hovered
              ? `0 0 26px ${glow}66, 0 0 46px ${glow}33`
              : undefined,
          }}
        >
          <SkillLogo item={skill} size={skill.size} />
          {hovered && (
            <div className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white shadow-md">
              {skill.label}
            </div>
          )}
        </div>
      </div>
    );
  }
);
OrbitingSkill.displayName = "OrbitingSkill";

const OrbitPath = memo(
  ({ radius, glowColor, delay }: { radius: number; glowColor: GlowColor; delay: number }) => {
    const colors =
      glowColor === "purple"
        ? { p: "rgba(147,51,234,0.35)", s: "rgba(147,51,234,0.18)", b: "rgba(147,51,234,0.3)" }
        : { p: "rgba(6,182,212,0.35)", s: "rgba(6,182,212,0.18)", b: "rgba(6,182,212,0.3)" };
    return (
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width: radius * 2, height: radius * 2 }}
      >
        <div
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            background: `radial-gradient(circle, transparent 55%, ${colors.s} 80%, ${colors.p} 100%)`,
            boxShadow: `0 0 50px ${colors.p}, inset 0 0 50px ${colors.s}`,
            animation: "pulse 4s ease-in-out infinite",
            animationDelay: `${delay}s`,
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{ border: `1px solid ${colors.b}` }}
        />
      </div>
    );
  }
);
OrbitPath.displayName = "OrbitPath";

const DEFAULT_ITEMS: OrbitingSkillItem[] = [
  { label: "React", slug: "react" },
  { label: "Next.js", slug: "nextdotjs" },
  { label: "Angular", slug: "angular" },
  { label: "Node.js", slug: "nodedotjs" },
  { label: "TypeScript", slug: "typescript" },
  { label: "Tailwind CSS", slug: "tailwindcss" },
  { label: "FastAPI", slug: "fastapi" },
  { label: "Laravel", slug: "laravel" },
  { label: "Spring Boot", slug: "spring" },
  { label: "Flutter", slug: "flutter" },
  { label: "PostgreSQL", slug: "postgresql" },
  { label: "Docker", slug: "docker" },
];

export default function OrbitingSkills({
  items = DEFAULT_ITEMS,
}: {
  items?: OrbitingSkillItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState(440);
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Évite les incohérences d'hydratation : les icônes en mouvement (positions
  // calculées via requestAnimationFrame / ResizeObserver) ne sont rendues
  // qu'après le montage côté client.
  useEffect(() => setMounted(true), []);

  // Taille responsive du conteneur
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      setBox(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Boucle d'animation
  useEffect(() => {
    if (paused) return;
    let raf: number;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTime((t) => t + dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  // Réduit le mouvement si l'utilisateur le demande
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const h = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  // Répartition des compétences sur deux orbites
  const iconSize = Math.max(30, Math.min(46, box * 0.11));
  const innerR = box * 0.27;
  const outerR = box * 0.4;
  const innerCount = Math.ceil(items.length / 2);

  const placed: PlacedSkill[] = items.map((item, i) => {
    const isInner = i < innerCount;
    const idxInOrbit = isInner ? i : i - innerCount;
    const countInOrbit = isInner ? innerCount : items.length - innerCount;
    return {
      ...item,
      id: `${item.label}-${i}`,
      orbit: isInner ? 0 : 1,
      radius: isInner ? innerR : outerR,
      size: iconSize,
      speed: isInner ? 0.45 : -0.3,
      phase: (idxInOrbit / countInOrbit) * Math.PI * 2,
    };
  });

  const centerSize = Math.max(56, Math.min(80, box * 0.17));

  return (
    <div className="flex w-full items-center justify-center">
      <div
        ref={containerRef}
        className="relative aspect-square w-full max-w-[440px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Icône centrale "code" */}
        <div
          className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 shadow-2xl"
          style={{ width: centerSize, height: centerSize }}
        >
          <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-500/25 blur-xl" />
          <div
            className="absolute inset-0 animate-pulse rounded-full bg-purple-500/20 blur-2xl"
            style={{ animationDelay: "1s" }}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={centerSize * 0.45}
            height={centerSize * 0.45}
            viewBox="0 0 24 24"
            fill="none"
            stroke="url(#codeGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative z-10"
          >
            <defs>
              <linearGradient id="codeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#9333EA" />
              </linearGradient>
            </defs>
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>

        {/* Orbites */}
        <OrbitPath radius={innerR} glowColor="cyan" delay={0} />
        <OrbitPath radius={outerR} glowColor="purple" delay={1.5} />

        {/* Compétences en orbite (client uniquement) */}
        {mounted &&
          placed.map((skill) => {
            const angle = reduceMotion
              ? skill.phase
              : time * skill.speed + skill.phase;
            return <OrbitingSkill key={skill.id} skill={skill} angle={angle} />;
          })}
      </div>
    </div>
  );
}
