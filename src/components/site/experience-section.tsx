"use client";

import { motion } from "motion/react";
import { Briefcase, MapPin } from "lucide-react";
import { SectionWrapper } from "./section-wrapper";
import { Badge } from "@/components/ui/badge";

type Experience = {
  id: number;
  role: string;
  company: string;
  location?: string | null;
  type?: string | null;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  bulletsList: string[];
};

export function ExperienceSection({
  title,
  subtitle,
  experiences,
}: {
  title: string;
  subtitle?: string | null;
  experiences: Experience[];
}) {
  return (
    <SectionWrapper id="experience" eyebrow="Parcours" title={title} subtitle={subtitle}>
      <div className="relative mx-auto max-w-3xl">
        {/* Ligne verticale */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-5" />

        <div className="space-y-8">
          {experiences.map((xp, i) => (
            <motion.div
              key={xp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-12 sm:pl-16"
            >
              <span className="absolute left-0 top-1 grid size-8 place-items-center rounded-full border border-primary/40 bg-background text-primary sm:size-10">
                <Briefcase className="size-4 sm:size-5" />
              </span>

              <div className="rounded-2xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold">{xp.role}</h3>
                  <span className="text-sm text-muted-foreground">
                    {xp.startDate} – {xp.current ? "Aujourd'hui" : xp.endDate}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{xp.company}</span>
                  {xp.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {xp.location}
                    </span>
                  )}
                  {xp.type && (
                    <Badge variant="secondary" className="rounded-full">
                      {xp.type}
                    </Badge>
                  )}
                </div>
                {xp.bulletsList.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {xp.bulletsList.map((b, bi) => (
                      <li key={bi} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
