import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/page-header";
import { ProfileForm } from "@/components/admin/profile-form";
import { getProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const profile = await getProfile();
  if (!profile) notFound();

  return (
    <div>
      <PageHeader
        title="Profil"
        description="Vos informations personnelles et le contenu du hero."
      />
      <ProfileForm profile={profile} />
    </div>
  );
}
