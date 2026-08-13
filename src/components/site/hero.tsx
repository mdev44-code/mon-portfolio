"use client";

import { LayoutGroup, motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { TextRotate } from "@/components/ui/text-rotate";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] as const },
  }),
};

export function Hero({
  title,
  announcement,
  heroPrefix,
  heroSuffix,
  shortBio,
  words,
  cvUrl,
}: {
  title: string;
  announcement?: string | null;
  heroPrefix: string;
  heroSuffix: string;
  shortBio: string;
  words: string[];
  cvUrl?: string | null;
}) {
  const rotating = words.length ? words : [title];

  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pt-28 pb-20 text-center"
    >
      <div className="mx-auto max-w-4xl">
        {announcement && (
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-sm text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {announcement}
          </motion.div>
        )}

        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.25em] text-primary"
        >
          {title}
        </motion.p>

        <LayoutGroup>
          <motion.h1
            layout
            className="font-heading text-[clamp(1.5rem,7vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight"
          >
            <motion.span
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="block text-gradient"
            >
              {heroPrefix}
            </motion.span>

            <span className="mt-2 flex flex-wrap items-center justify-center gap-x-3">
              <TextRotate
                texts={rotating}
                mainClassName="justify-center overflow-hidden rounded-2xl bg-primary px-3 py-1 text-primary-foreground shadow-lg shadow-primary/30 sm:px-4 sm:py-2"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2400}
              />
            </span>

            <motion.span
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-2 block text-gradient"
            >
              {heroSuffix}
            </motion.span>
          </motion.h1>
        </LayoutGroup>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mt-7 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          {shortBio}
        </motion.p>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            render={<Link href="#contact" />}
            nativeButton={false}
            size="lg"
            className="group rounded-full"
          >
            Me contacter
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          {cvUrl && (
            <Button
              render={<a href={cvUrl} download />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="rounded-full"
            >
              <Download className="size-4" />
              Télécharger mon CV
            </Button>
          )}
        </motion.div>
      </div>

      {/* Indicateur de défilement — collé au bas du hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 sm:bottom-8"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-muted-foreground/40 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-muted-foreground/70"
          />
        </div>
      </motion.div>
    </section>
  );
}
