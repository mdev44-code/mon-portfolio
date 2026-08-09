"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Folder, Star } from "lucide-react";
import { GithubIcon } from "./brand-icons";
import { SectionWrapper } from "./section-wrapper";
import { Badge } from "@/components/ui/badge";

type Project = {
  id: number;
  title: string;
  description: string;
  imageUrl?: string | null;
  tagsList: string[];
  demoUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
};

export function ProjectsSection({
  title,
  subtitle,
  projects,
}: {
  title: string;
  subtitle?: string | null;
  projects: Project[];
}) {
  return (
    <SectionWrapper id="projects" eyebrow="Réalisations" title={title} subtitle={subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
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
              {p.featured && (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary/90 px-2.5 py-1 text-xs font-medium text-primary-foreground backdrop-blur">
                  <Star className="size-3 fill-current" /> Coup de cœur
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>

              {p.tagsList.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tagsList.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}

              {(p.demoUrl || p.repoUrl) && (
                <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-sm">
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      Démo <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                    >
                      <GithubIcon className="size-4" /> Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
