import "server-only";
import { prisma } from "@/lib/db";

export type Socials = {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  website?: string;
};

function safeParse<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function getProfile() {
  const profile = await prisma.profile.findUnique({ where: { id: 1 } });
  if (!profile) return null;
  return {
    ...profile,
    rotatingWordsList: safeParse<string[]>(profile.rotatingWords, []),
    socialsObj: safeParse<Socials>(profile.socials, {}),
  };
}

export type ProfileWithParsed = NonNullable<
  Awaited<ReturnType<typeof getProfile>>
>;

export async function getSections(onlyEnabled = true) {
  return prisma.section.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getProjects(onlyEnabled = true) {
  const projects = await prisma.project.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
  return projects.map((p) => ({ ...p, tagsList: safeParse<string[]>(p.tags, []) }));
}

export async function getSkills(onlyEnabled = true) {
  return prisma.skill.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getExperiences(onlyEnabled = true) {
  const xp = await prisma.experience.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: { order: "asc" },
  });
  return xp.map((e) => ({ ...e, bulletsList: safeParse<string[]>(e.bullets, []) }));
}

export async function getCertifications(onlyEnabled = true) {
  return prisma.certification.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getServices(onlyEnabled = true) {
  return prisma.service.findMany({
    where: onlyEnabled ? { enabled: true } : undefined,
    orderBy: { order: "asc" },
  });
}
