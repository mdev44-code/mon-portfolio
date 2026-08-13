"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  LayoutList,
  FolderKanban,
  Wrench,
  Briefcase,
  GraduationCap,
  Sparkles,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { logout } from "@/lib/actions/auth";

const nav = [
  { href: "/md-confidential", label: "Vue d'ensemble", icon: LayoutDashboard },
  { href: "/md-confidential/profil", label: "Profil", icon: User },
  { href: "/md-confidential/sections", label: "Sections", icon: LayoutList },
  { href: "/md-confidential/projets", label: "Projets", icon: FolderKanban },
  { href: "/md-confidential/competences", label: "Compétences", icon: Wrench },
  { href: "/md-confidential/experiences", label: "Expériences", icon: Briefcase },
  { href: "/md-confidential/formations", label: "Formations", icon: GraduationCap },
  { href: "/md-confidential/services", label: "Services", icon: Sparkles },
  { href: "/md-confidential/messages", label: "Messages", icon: Mail },
];

export function AdminSidebar({ unread }: { unread: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NavContent = () => (
    <>
      <div className="flex items-center gap-2 px-2 py-1">
        <span className="grid size-9 place-items-center rounded-lg bg-primary font-heading text-sm font-bold text-primary-foreground">
          MD
        </span>
        <div className="leading-tight">
          <p className="font-heading text-sm font-semibold">Dashboard</p>
          <p className="text-xs text-muted-foreground">Portfolio Madina</p>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-1">
        {nav.map((item) => {
          const active =
            item.href === "/md-confidential"
              ? pathname === "/md-confidential"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-3">
                <item.icon className="size-4" />
                {item.label}
              </span>
              {item.href === "/md-confidential/messages" && unread > 0 && (
                <span
                  className={cn(
                    "grid min-w-5 place-items-center rounded-full px-1.5 text-xs font-semibold",
                    active
                      ? "bg-primary-foreground text-primary"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  {unread}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-border pt-4">
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ExternalLink className="size-4" /> Voir le site
          </Link>
          <ThemeToggle />
        </div>
        <form action={logout}>
          <Button
            type="submit"
            variant="outline"
            className="w-full justify-start gap-3"
          >
            <LogOut className="size-4" /> Déconnexion
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      {/* Barre mobile */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-border bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        <span className="font-heading font-semibold">Dashboard</span>
        <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
          <Menu className="size-5" />
        </Button>
      </div>

      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-background p-4 transition-transform md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="mb-2 flex justify-end md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
            <X className="size-5" />
          </Button>
        </div>
        <NavContent />
      </aside>

      {/* Espace pour la barre mobile */}
      <div className="h-14 md:hidden" />
    </>
  );
}
