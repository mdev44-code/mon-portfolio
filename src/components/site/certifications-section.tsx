"use client";

import { motion } from "motion/react";
import { GraduationCap, Award, ExternalLink } from "lucide-react";
import { SectionWrapper } from "./section-wrapper";

type Certification = {
  id: number;
  kind: string;
  title: string;
  institution: string;
  date: string;
  description?: string | null;
  url?: string | null;
};

export function CertificationsSection({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string | null;
  items: Certification[];
}) {
  return (
    <SectionWrapper
      id="certifications"
      eyebrow="Cursus"
      title={title}
      subtitle={subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((c, i) => {
          const Icon = c.kind === "certification" ? Award : GraduationCap;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="flex gap-4 rounded-2xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/40"
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-primary">
                    {c.kind === "certification" ? "Certification" : "Formation"}
                  </span>
                  <span className="text-xs text-muted-foreground">· {c.date}</span>
                </div>
                <h3 className="mt-1 font-heading font-semibold leading-snug">
                  {c.title}
                </h3>
                <p className="text-sm text-muted-foreground">{c.institution}</p>
                {c.description && (
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                )}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Voir <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
