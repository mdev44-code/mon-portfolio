import { PageHeader } from "@/components/admin/page-header";
import { SectionsManager } from "@/components/admin/sections-manager";
import { getSections } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SectionsPage() {
  const sections = await getSections(false);

  return (
    <div>
      <PageHeader
        title="Sections"
        description="Activez, masquez et réordonnez les sections de votre site."
      />
      <SectionsManager initial={sections} />
    </div>
  );
}
