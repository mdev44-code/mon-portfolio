import Link from "next/link";
import {
  FolderKanban,
  Wrench,
  Briefcase,
  GraduationCap,
  Sparkles,
  Mail,
  ArrowRight,
  Eye,
  User,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { getProfile } from "@/lib/data";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const [profile, projects, skills, experiences, certs, services, unread, sections] =
    await Promise.all([
      getProfile(),
      prisma.project.count(),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.certification.count(),
      prisma.service.count(),
      prisma.message.count({ where: { read: false } }),
      prisma.section.count({ where: { enabled: true } }),
    ]);

  const stats = [
    { label: "Projets", value: projects, icon: FolderKanban, href: "/md-confidential/projets" },
    { label: "Compétences", value: skills, icon: Wrench, href: "/md-confidential/competences" },
    { label: "Expériences", value: experiences, icon: Briefcase, href: "/md-confidential/experiences" },
    { label: "Formations", value: certs, icon: GraduationCap, href: "/md-confidential/formations" },
    { label: "Services", value: services, icon: Sparkles, href: "/md-confidential/services" },
    { label: "Messages non lus", value: unread, icon: Mail, href: "/md-confidential/messages", highlight: unread > 0 },
  ];

  return (
    <div>
      <PageHeader
        title={`Bonjour, ${profile?.fullName.split(" ")[1] ?? "Madina"} 👋`}
        description="Voici un aperçu de votre portfolio."
        action={
          <Button
            render={<Link href="/" target="_blank" />}
            nativeButton={false}
            variant="outline"
            className="gap-2"
          >
            <Eye className="size-4" /> Voir le site
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`group rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${
              s.highlight ? "border-primary/50" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <p className="mt-4 font-heading text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-heading text-lg font-semibold">Raccourcis</h2>
          <div className="mt-4 flex flex-col gap-2">
            <QuickLink href="/md-confidential/profil" icon={User} label="Modifier mon profil & le hero" />
            <QuickLink href="/md-confidential/sections" icon={Sparkles} label="Réorganiser les sections" />
            <QuickLink href="/md-confidential/projets" icon={FolderKanban} label="Ajouter un projet" />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-heading text-lg font-semibold">État du site</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center justify-between">
              <span>Sections actives</span>
              <span className="font-medium text-foreground">{sections}</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Profil</span>
              <span className="font-medium text-foreground">
                {profile ? "Configuré ✅" : "À compléter"}
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>CV en ligne</span>
              <span className="font-medium text-foreground">
                {profile?.cvUrl ? "Oui ✅" : "Non"}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function QuickLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-accent"
    >
      <Icon className="size-4 text-primary" />
      {label}
      <ArrowRight className="ml-auto size-4 text-muted-foreground" />
    </Link>
  );
}
