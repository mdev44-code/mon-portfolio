"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

type NavItem = { key: string; title: string };

export function Navbar({
  items,
  initials,
  cvUrl,
}: {
  items: NavItem[];
  initials: string;
  cvUrl?: string | null;
}) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const links = [{ key: "accueil", title: "Accueil" }, ...items];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300",
          scrolled
            ? "glass border-border shadow-lg shadow-primary/5"
            : "border-transparent bg-transparent"
        )}
      >
        <Link
          href="#accueil"
          className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            {initials}
          </span>
          <span className="hidden sm:inline">Madina</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.key}
              href={`#${l.key}`}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {l.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {cvUrl && (
            <Button
              render={<a href={cvUrl} download />}
              nativeButton={false}
              size="sm"
              className="hidden rounded-full sm:inline-flex"
            >
              <Download className="size-4" />
              CV
            </Button>
          )}
          <ThemeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="px-4 pt-2 font-heading text-xl">
                Navigation
              </SheetTitle>
              <div className="mt-4 flex flex-col gap-1 px-2">
                {links.map((l) => (
                  <Link
                    key={l.key}
                    href={`#${l.key}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {l.title}
                  </Link>
                ))}
                {cvUrl && (
                  <Button
                    render={
                      <a href={cvUrl} download onClick={() => setOpen(false)} />
                    }
                    nativeButton={false}
                    className="mt-3 mx-2"
                  >
                    <Download className="size-4" />
                    Télécharger mon CV
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
