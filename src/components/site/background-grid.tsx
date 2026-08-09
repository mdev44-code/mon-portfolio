"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface Beam {
  id: number;
  pos: number; // percentage position along the cross-axis
  delay: number;
  duration: number;
  length: number; // percentage length of the beam
}

function makeBeams(count: number, seed: number): Beam[] {
  // simple deterministic PRNG so SSR and client match
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, id) => ({
    id,
    pos: 5 + Math.round(rand() * 90),
    delay: rand() * 6,
    duration: 4 + rand() * 5,
    length: 12 + rand() * 20,
  }));
}

/**
 * Fond animé : grille bleutée qui s'estompe sur les bords,
 * rayons lumineux qui parcourent la grille et halos "aurora".
 * Inspiré de l'animation de référence, décliné en clair/sombre.
 */
export function BackgroundGrid({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const verticalBeams = useMemo(() => makeBeams(6, 1234), []);
  const horizontalBeams = useMemo(() => makeBeams(4, 8765), []);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background",
        className
      )}
    >
      {/* Grille */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 78%)",
        }}
      />

      {/* Halos aurora */}
      <div className="absolute -left-1/4 top-[-10%] h-[55vh] w-[55vh] rounded-full bg-primary/20 blur-[110px] animate-aurora" />
      <div
        className="absolute right-[-10%] top-[10%] h-[45vh] w-[45vh] rounded-full bg-chart-3/15 blur-[120px] animate-aurora"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-15%] left-1/3 h-[50vh] w-[50vh] rounded-full bg-chart-2/15 blur-[120px] animate-aurora"
        style={{ animationDelay: "-11s" }}
      />

      {/* Rayons verticaux */}
      {mounted &&
        verticalBeams.map((b) => (
          <motion.span
            key={`v-${b.id}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-primary to-transparent"
            style={{ left: `${b.pos}%`, height: `${b.length}%` }}
            initial={{ top: "-20%", opacity: 0 }}
            animate={{ top: ["-20%", "110%"], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 3,
            }}
          />
        ))}

      {/* Rayons horizontaux */}
      {mounted &&
        horizontalBeams.map((b) => (
          <motion.span
            key={`h-${b.id}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent"
            style={{ top: `${b.pos}%`, width: `${b.length}%` }}
            initial={{ left: "-20%", opacity: 0 }}
            animate={{ left: ["-20%", "110%"], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: b.duration + 1,
              delay: b.delay + 1.5,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 4,
            }}
          />
        ))}

      {/* Vignette pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/0 to-background/80" />
    </div>
  );
}
