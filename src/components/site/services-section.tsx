"use client";

import { motion } from "motion/react";
import {
  Server,
  Boxes,
  Smartphone,
  Rocket,
  Database,
  ShieldCheck,
  Code2,
  Cog,
  type LucideIcon,
} from "lucide-react";
import { SectionWrapper } from "./section-wrapper";

const ICONS: Record<string, LucideIcon> = {
  Server,
  Boxes,
  Smartphone,
  Rocket,
  Database,
  ShieldCheck,
  Code2,
  Cog,
};

type Service = {
  id: number;
  title: string;
  description: string;
  icon?: string | null;
};

export function ServicesSection({
  title,
  subtitle,
  services,
}: {
  title: string;
  subtitle?: string | null;
  services: Service[];
}) {
  return (
    <SectionWrapper id="services" eyebrow="Services" title={title} subtitle={subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = (s.icon && ICONS[s.icon]) || Cog;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="absolute -right-6 -top-6 size-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
              <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <Icon className="size-6" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
