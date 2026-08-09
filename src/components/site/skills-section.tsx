"use client";

import { motion } from "motion/react";
import { SectionWrapper } from "./section-wrapper";

type Skill = {
  id: number;
  name: string;
  category: string;
  level: number;
  icon?: string | null;
};

export function SkillsSection({
  title,
  subtitle,
  skills,
}: {
  title: string;
  subtitle?: string | null;
  skills: Skill[];
}) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <SectionWrapper id="skills" eyebrow="Stack" title={title} subtitle={subtitle}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: ci * 0.06 }}
            className="rounded-2xl border border-border bg-card/50 p-6"
          >
            <h3 className="mb-5 font-heading text-lg font-semibold">{cat}</h3>
            <div className="space-y-4">
              {skills
                .filter((s) => s.category === cat)
                .map((s) => (
                  <div key={s.id}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium">
                        {s.icon && <span className="mr-1.5">{s.icon}</span>}
                        {s.name}
                      </span>
                      <span className="text-xs text-muted-foreground">{s.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-chart-3"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
