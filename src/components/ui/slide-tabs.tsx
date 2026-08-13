"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type CursorPos = { left: number; width: number; opacity: number };

export type SlideTabsProps = {
  /** Libellés des onglets, dans l'ordre. */
  tabs: string[];
  /** Index de l'onglet actif (composant contrôlé). */
  value: number;
  onChange: (index: number) => void;
  className?: string;
};

/**
 * Onglets avec curseur glissant, adaptés au thème du portfolio
 * (tokens Tailwind, mode clair/sombre, responsive). Contrôlé via `value`.
 */
export function SlideTabs({ tabs, value, onChange, className }: SlideTabsProps) {
  const [cursor, setCursor] = React.useState<CursorPos>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const tabsRef = React.useRef<(HTMLLIElement | null)[]>([]);

  const moveTo = React.useCallback((index: number) => {
    const el = tabsRef.current[index];
    if (!el) return;
    setCursor({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
  }, []);

  // Positionne le curseur sur l'onglet actif (montage + changement).
  React.useEffect(() => {
    moveTo(value);
  }, [value, moveTo]);

  // Recalcule au redimensionnement (responsive).
  React.useEffect(() => {
    const onResize = () => moveTo(value);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [value, moveTo]);

  return (
    <div className={cn("flex w-full justify-center", className)}>
      <ul
        role="tablist"
        onMouseLeave={() => moveTo(value)}
        className="relative flex w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-card/60 p-1 backdrop-blur [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, i) => {
          const active = i === value;
          return (
            <li
              key={tab}
              role="tab"
              aria-selected={active}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              onClick={() => onChange(i)}
              onMouseEnter={() => moveTo(i)}
              className={cn(
                "relative z-10 block cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-5 sm:py-2 sm:text-sm",
                active
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </li>
          );
        })}

        <motion.li
          aria-hidden
          animate={cursor}
          transition={{ type: "spring", stiffness: 350, damping: 32 }}
          className="absolute inset-y-1 left-0 z-0 rounded-full bg-primary shadow-sm shadow-primary/25"
        />
      </ul>
    </div>
  );
}
