import Link from "next/link";
import { Globe, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import type { Socials } from "@/lib/data";

export function Footer({
  fullName,
  email,
  socials,
}: {
  fullName: string;
  email: string;
  socials: Socials;
}) {
  return (
    <footer className="relative mt-10 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {fullName}. Conçu & développé avec soin.
        </p>
        <div className="flex items-center gap-3">
          {socials.github && (
            <FooterLink href={socials.github} label="GitHub">
              <GithubIcon className="size-4" />
            </FooterLink>
          )}
          {socials.linkedin && (
            <FooterLink href={socials.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </FooterLink>
          )}
          {socials.website && (
            <FooterLink href={socials.website} label="Site">
              <Globe className="size-4" />
            </FooterLink>
          )}
          {email && (
            <FooterLink href={`mailto:${email}`} label="Email">
              <Mail className="size-4" />
            </FooterLink>
          )}
          <Link
            href="/admin"
            className="ml-2 text-xs text-muted-foreground/60 transition-colors hover:text-primary"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {children}
    </a>
  );
}
