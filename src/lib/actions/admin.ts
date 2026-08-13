"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";

async function requireAuth() {
  if (!(await isAuthenticated())) redirect("/md-confidential/login");
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/md-confidential", "layout");
}

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => {
  const v = str(fd, k);
  return v.length ? v : null;
};
const num = (fd: FormData, k: string, def = 0) => {
  const n = Number(fd.get(k));
  return Number.isFinite(n) ? n : def;
};
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";

/** Convertit une saisie multi-lignes / séparée par virgules en tableau JSON. */
function toJsonList(raw: string, splitByNewline = false): string {
  const parts = (splitByNewline ? raw.split(/\r?\n/) : raw.split(","))
    .map((s) => s.trim())
    .filter(Boolean);
  return JSON.stringify(parts);
}

/* ----------------------------- PROFIL ----------------------------- */
export async function updateProfile(fd: FormData) {
  await requireAuth();
  await prisma.profile.update({
    where: { id: 1 },
    data: {
      fullName: str(fd, "fullName"),
      title: str(fd, "title"),
      location: str(fd, "location"),
      email: str(fd, "email"),
      phone: optStr(fd, "phone"),
      shortBio: str(fd, "shortBio"),
      bio: str(fd, "bio"),
      avatarUrl: optStr(fd, "avatarUrl"),
      cvUrl: optStr(fd, "cvUrl"),
      announcement: optStr(fd, "announcement"),
      heroPrefix: str(fd, "heroPrefix"),
      heroSuffix: str(fd, "heroSuffix"),
      rotatingWords: toJsonList(str(fd, "rotatingWords"), true),
      socials: JSON.stringify({
        github: optStr(fd, "github") ?? "",
        linkedin: optStr(fd, "linkedin") ?? "",
        instagram: optStr(fd, "instagram") ?? "",
        twitter: optStr(fd, "twitter") ?? "",
        website: optStr(fd, "website") ?? "",
      }),
    },
  });
  refresh();
}

/* ---------------------------- SECTIONS ---------------------------- */
export async function updateSection(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id");
  await prisma.section.update({
    where: { id },
    data: { title: str(fd, "title"), subtitle: optStr(fd, "subtitle") },
  });
  refresh();
}

export async function toggleSection(id: number, enabled: boolean) {
  await requireAuth();
  await prisma.section.update({ where: { id }, data: { enabled } });
  refresh();
}

export async function reorderSections(orderedIds: number[]) {
  await requireAuth();
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.section.update({ where: { id }, data: { order: index } })
    )
  );
  refresh();
}

/* ---------------------------- PROJETS ----------------------------- */
export async function saveProject(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id", 0);
  const data = {
    title: str(fd, "title"),
    description: str(fd, "description"),
    content: optStr(fd, "content"),
    imageUrl: optStr(fd, "imageUrl"),
    category: str(fd, "category") || "personnel",
    tags: toJsonList(str(fd, "tags")),
    demoUrl: optStr(fd, "demoUrl"),
    repoUrl: optStr(fd, "repoUrl"),
    featured: bool(fd, "featured"),
    enabled: bool(fd, "enabled"),
    order: num(fd, "order"),
  };
  if (id) await prisma.project.update({ where: { id }, data });
  else await prisma.project.create({ data });
  refresh();
}

export async function deleteProject(id: number) {
  await requireAuth();
  await prisma.project.delete({ where: { id } });
  refresh();
}

/* -------------------------- COMPÉTENCES --------------------------- */
export async function saveSkill(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id", 0);
  const data = {
    name: str(fd, "name"),
    category: str(fd, "category") || "Backend",
    level: Math.max(0, Math.min(100, num(fd, "level", 80))),
    icon: optStr(fd, "icon"),
    enabled: bool(fd, "enabled"),
    order: num(fd, "order"),
  };
  if (id) await prisma.skill.update({ where: { id }, data });
  else await prisma.skill.create({ data });
  refresh();
}

export async function deleteSkill(id: number) {
  await requireAuth();
  await prisma.skill.delete({ where: { id } });
  refresh();
}

/* -------------------------- EXPÉRIENCES --------------------------- */
export async function saveExperience(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id", 0);
  const data = {
    role: str(fd, "role"),
    company: str(fd, "company"),
    location: optStr(fd, "location"),
    type: optStr(fd, "type"),
    startDate: str(fd, "startDate"),
    endDate: optStr(fd, "endDate"),
    current: bool(fd, "current"),
    bullets: toJsonList(str(fd, "bullets"), true),
    enabled: bool(fd, "enabled"),
    order: num(fd, "order"),
  };
  if (id) await prisma.experience.update({ where: { id }, data });
  else await prisma.experience.create({ data });
  refresh();
}

export async function deleteExperience(id: number) {
  await requireAuth();
  await prisma.experience.delete({ where: { id } });
  refresh();
}

/* -------------------------- FORMATIONS ---------------------------- */
export async function saveCertification(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id", 0);
  const data = {
    kind: str(fd, "kind") || "formation",
    title: str(fd, "title"),
    institution: str(fd, "institution"),
    date: str(fd, "date"),
    description: optStr(fd, "description"),
    url: optStr(fd, "url"),
    enabled: bool(fd, "enabled"),
    order: num(fd, "order"),
  };
  if (id) await prisma.certification.update({ where: { id }, data });
  else await prisma.certification.create({ data });
  refresh();
}

export async function deleteCertification(id: number) {
  await requireAuth();
  await prisma.certification.delete({ where: { id } });
  refresh();
}

/* ---------------------------- SERVICES ---------------------------- */
export async function saveService(fd: FormData) {
  await requireAuth();
  const id = num(fd, "id", 0);
  const data = {
    title: str(fd, "title"),
    description: str(fd, "description"),
    icon: optStr(fd, "icon"),
    enabled: bool(fd, "enabled"),
    order: num(fd, "order"),
  };
  if (id) await prisma.service.update({ where: { id }, data });
  else await prisma.service.create({ data });
  refresh();
}

export async function deleteService(id: number) {
  await requireAuth();
  await prisma.service.delete({ where: { id } });
  refresh();
}

/* ---------------------------- MESSAGES ---------------------------- */
export async function markMessageRead(id: number, read: boolean) {
  await requireAuth();
  await prisma.message.update({ where: { id }, data: { read } });
  revalidatePath("/md-confidential", "layout");
}

export async function deleteMessage(id: number) {
  await requireAuth();
  await prisma.message.delete({ where: { id } });
  revalidatePath("/md-confidential", "layout");
}
