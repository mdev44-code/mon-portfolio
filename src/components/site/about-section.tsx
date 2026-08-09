"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { RotateCw, Undo2, User } from "lucide-react";
import { SectionWrapper } from "./section-wrapper";
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from "./brand-icons";
import type { Socials } from "@/lib/data";

export function AboutSection({
  title,
  subtitle,
  bio,
  avatarUrl,
  fullName,
  socials,
}: {
  title: string;
  subtitle?: string | null;
  bio: string;
  avatarUrl?: string | null;
  fullName: string;
  socials: Socials;
}) {
  return (
    <SectionWrapper id="about" eyebrow="À propos" title={title} subtitle={subtitle}>
      <div className="grid items-center gap-10 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3"
        >
          <p className="text-lg leading-relaxed text-muted-foreground">{bio}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto w-full max-w-xs md:col-span-2"
        >
          <FlipCard avatarUrl={avatarUrl} fullName={fullName} socials={socials} />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

function FlipCard({
  avatarUrl,
  fullName,
  socials,
}: {
  avatarUrl?: string | null;
  fullName: string;
  socials: Socials;
}) {
  const [flipped, setFlipped] = useState(false);

  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const links = [
    { key: "github", href: socials.github, label: "GitHub", Icon: GithubIcon },
    { key: "linkedin", href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { key: "instagram", href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { key: "twitter", href: socials.twitter, label: "X", Icon: XIcon },
  ];

  return (
    <div className="[perspective:1200px]">
      <motion.div
        className="relative aspect-[4/5] w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Recto — image */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-border shadow-xl [backface-visibility:hidden]">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={fullName}
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/25 via-chart-3/15 to-background">
              <span className="grid size-24 place-items-center rounded-full bg-primary/15 font-heading text-3xl font-bold text-primary">
                {initials}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <User className="size-4" /> Ajoutez votre photo
              </span>
            </div>
          )}

          {/* léger dégradé bas pour lisibilité */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />

          {/* bouton pour retourner */}
          <button
            type="button"
            onClick={() => setFlipped(true)}
            aria-label="Voir mes réseaux"
            className="group absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <RotateCw className="size-3.5 transition-transform group-hover:rotate-180" />
            Mes réseaux
          </button>
        </div>

        {/* Verso — réseaux sociaux */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-3xl border border-border bg-gradient-to-br from-primary/15 via-card to-card p-6 shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="font-heading text-lg font-semibold">Restons connectés</p>
          <div className="grid grid-cols-2 gap-3">
            {links.map(({ key, href, label, Icon }) =>
              href ? (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-14 items-center justify-center rounded-2xl border border-border bg-background/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon className="size-6" />
                </a>
              ) : (
                <span
                  key={key}
                  aria-label={`${label} (non renseigné)`}
                  className="flex size-14 items-center justify-center rounded-2xl border border-dashed border-border/60 text-muted-foreground/30"
                >
                  <Icon className="size-6" />
                </span>
              )
            )}
          </div>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            aria-label="Revenir à la photo"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Undo2 className="size-3.5" /> Retour
          </button>
        </div>
      </motion.div>
    </div>
  );
}
