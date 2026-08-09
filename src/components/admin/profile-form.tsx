"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { updateProfile } from "@/lib/actions/admin";
import type { ProfileWithParsed } from "@/lib/data";

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-heading text-lg font-semibold">{title}</h2>
      {description && (
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function F({
  name,
  label,
  full,
  children,
  help,
}: {
  name: string;
  label: string;
  full?: boolean;
  children: React.ReactNode;
  help?: string;
}) {
  return (
    <div className={`space-y-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <Label htmlFor={name}>{label}</Label>
      {children}
      {help && <p className="text-xs text-muted-foreground">{help}</p>}
    </div>
  );
}

export function ProfileForm({ profile }: { profile: ProfileWithParsed }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const s = profile.socialsObj;

  async function handle(fd: FormData) {
    setSaving(true);
    try {
      await updateProfile(fd);
      toast.success("Profil mis à jour.");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la mise à jour.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form action={handle} className="space-y-6 pb-24">
      <Card title="Identité" description="Vos informations principales.">
        <F name="fullName" label="Nom complet">
          <Input id="fullName" name="fullName" defaultValue={profile.fullName} required />
        </F>
        <F name="title" label="Titre / Métier">
          <Input id="title" name="title" defaultValue={profile.title} required />
        </F>
        <F name="location" label="Localisation">
          <Input id="location" name="location" defaultValue={profile.location} required />
        </F>
        <F name="email" label="Email">
          <Input id="email" name="email" type="email" defaultValue={profile.email} required />
        </F>
        <F name="phone" label="Téléphone">
          <Input id="phone" name="phone" defaultValue={profile.phone ?? ""} />
        </F>
        <F name="avatarUrl" label="Photo (URL)">
          <Input id="avatarUrl" name="avatarUrl" defaultValue={profile.avatarUrl ?? ""} placeholder="https://…" />
        </F>
        <F name="cvUrl" label="Lien du CV" full help="Chemin ou URL du PDF (ex. /cv/mon-cv.pdf).">
          <Input id="cvUrl" name="cvUrl" defaultValue={profile.cvUrl ?? ""} />
        </F>
      </Card>

      <Card
        title="Section Hero"
        description="Le titre animé de la page d'accueil : préfixe + mots en rotation + suffixe."
      >
        <F name="announcement" label="Badge d'annonce" full>
          <Input id="announcement" name="announcement" defaultValue={profile.announcement ?? ""} placeholder="Disponible pour de nouvelles opportunités 🚀" />
        </F>
        <F name="heroPrefix" label="Texte avant les mots animés">
          <Input id="heroPrefix" name="heroPrefix" defaultValue={profile.heroPrefix} />
        </F>
        <F name="heroSuffix" label="Texte après les mots animés">
          <Input id="heroSuffix" name="heroSuffix" defaultValue={profile.heroSuffix} />
        </F>
        <F
          name="rotatingWords"
          label="Mots animés (rotation)"
          full
          help="Un mot ou groupe de mots par ligne. Ils défileront avec l'animation."
        >
          <Textarea
            id="rotatingWords"
            name="rotatingWords"
            rows={5}
            defaultValue={profile.rotatingWordsList.join("\n")}
          />
        </F>
        <F name="shortBio" label="Sous-titre du hero" full>
          <Textarea id="shortBio" name="shortBio" rows={2} defaultValue={profile.shortBio} />
        </F>
      </Card>

      <Card title="À propos" description="Le texte de la section « À propos ».">
        <F name="bio" label="Biographie" full>
          <Textarea id="bio" name="bio" rows={5} defaultValue={profile.bio} />
        </F>
      </Card>

      <Card title="Réseaux sociaux" description="Laissez vide pour masquer un réseau.">
        <F name="github" label="GitHub">
          <Input id="github" name="github" defaultValue={s.github ?? ""} placeholder="https://github.com/…" />
        </F>
        <F name="linkedin" label="LinkedIn">
          <Input id="linkedin" name="linkedin" defaultValue={s.linkedin ?? ""} placeholder="https://linkedin.com/in/…" />
        </F>
        <F name="instagram" label="Instagram">
          <Input id="instagram" name="instagram" defaultValue={s.instagram ?? ""} placeholder="https://instagram.com/…" />
        </F>
        <F name="twitter" label="X / Twitter">
          <Input id="twitter" name="twitter" defaultValue={s.twitter ?? ""} placeholder="https://x.com/…" />
        </F>
        <F name="website" label="Site web">
          <Input id="website" name="website" defaultValue={s.website ?? ""} placeholder="https://…" />
        </F>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 px-4 py-3 backdrop-blur md:pl-64">
        <div className="mx-auto flex max-w-5xl justify-end">
          <Button type="submit" size="lg" disabled={saving} className="gap-2">
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Enregistrer les modifications
          </Button>
        </div>
      </div>
    </form>
  );
}
