"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Folder } from "lucide-react";
import { GithubIcon } from "./brand-icons";
import { SectionWrapper } from "./section-wrapper";
import { SlideTabs } from "@/components/ui/slide-tabs";
import { Badge } from "@/components/ui/badge";

type Project = {
  id: number;
  title: string;
  description: string;
  imageUrl?: string | null;
  category?: string | null;
  tagsList: string[];
  demoUrl?: string | null;
  repoUrl?: string | null;
};

const FILTERS = [
  { label: "Tous", value: "all" },
  { label: "Personnels", value: "personnel" },
  { label: "Professionnels", value: "professionnel" },
  { label: "Académique", value: "academique" },
] as const;

export function ProjectsSection({
  title,
  subtitle,
  projects,
}: {
  title: string;
  subtitle?: string | null;
  projects: Project[];
}) {
  const [active, setActive] = useState(0);

  // On n'affiche « Tous » + les catégories qui ont au moins un projet.
  const tabs = useMemo(
    () =>
      FILTERS.filter(
        (f) =>
          f.value === "all" ||
          projects.some((p) => (p.category ?? "personnel") === f.value)
      ),
    [projects]
  );

  const current = tabs[active] ?? tabs[0];

  const visible = useMemo(
    () =>
      current?.value === "all"
        ? projects
        : projects.filter((p) => (p.category ?? "personnel") === current?.value),
    [projects, current]
  );

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Réalisations"
      title={title}
      subtitle={subtitle}
    >
      {tabs.length > 1 && (
        <div className="mb-10">
          <SlideTabs
            tabs={tabs.map((t) => t.label)}
            value={active}
            onChange={setActive}
          />
        </div>
      )}

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/50 transition-colors duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Visuel */}
              <div className="relative aspect-[16/10] overflow-hidden">
                {p.imageUrl ? (
                  <Image
                    src={p.imageUrl}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/15 via-chart-3/10 to-transparent">
                    <Folder className="size-12 text-primary/50" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {p.description}
                </p>

                {p.tagsList.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tagsList.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className="rounded-full text-xs"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}

                {(p.repoUrl || p.demoUrl) && (
                  <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        <GithubIcon className="size-4" /> GitHub
                      </a>
                    )}
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Voir <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="py-12 text-center text-sm text-muted-foreground">
          Aucun projet dans cette catégorie pour le moment.
        </p>
      )}
    </SectionWrapper>
  );
}
