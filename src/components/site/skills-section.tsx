"use client";

import { motion } from "motion/react";
import { SectionWrapper } from "./section-wrapper";
import OrbitingSkills, {
  type OrbitingSkillItem,
} from "@/components/ui/orbiting-skills";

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
  const items: OrbitingSkillItem[] = skills.map((s) => ({
    label: s.name,
    slug: s.icon,
  }));

  return (
    <SectionWrapper id="skills" eyebrow="Stack" title={title} subtitle={subtitle}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <OrbitingSkills items={items} />
      </motion.div>

      {/* Liste accessible / repli si JS ou logos indisponibles */}
      <ul className="mt-8 flex flex-wrap justify-center gap-2">
        {skills.map((s) => (
          <li
            key={s.id}
            className="rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground"
          >
            {s.name}
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
