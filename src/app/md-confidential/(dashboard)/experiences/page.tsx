import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getExperiences } from "@/lib/data";
import { saveExperience, deleteExperience } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const fields: CrudField[] = [
  { name: "role", label: "Poste", type: "text", required: true, placeholder: "Développeur Backend" },
  { name: "company", label: "Entreprise", type: "text", required: true, placeholder: "Nom de l'entreprise" },
  { name: "location", label: "Lieu", type: "text", placeholder: "Dakar / Remote" },
  {
    name: "type",
    label: "Type",
    type: "select",
    options: ["Remote", "Freelance", "CDI", "CDD", "Stage", "Alternance"].map((t) => ({ value: t, label: t })),
  },
  { name: "startDate", label: "Date de début", type: "text", required: true, placeholder: "Août 2025" },
  { name: "endDate", label: "Date de fin", type: "text", placeholder: "Sept. 2025" },
  {
    name: "bullets",
    label: "Missions / réalisations",
    type: "textarea",
    rows: 4,
    help: "Une mission par ligne.",
  },
  { name: "order", label: "Position", type: "number", min: 0 },
  { name: "current", label: "Poste actuel", type: "switch" },
  { name: "enabled", label: "Visible sur le site", type: "switch" },
];

export default async function ExperiencesPage() {
  const experiences = await getExperiences(false);

  const items = experiences.map((e) => ({
    id: e.id,
    values: {
      role: e.role,
      company: e.company,
      location: e.location ?? "",
      type: e.type ?? "Freelance",
      startDate: e.startDate,
      endDate: e.endDate ?? "",
      bullets: e.bulletsList.join("\n"),
      order: e.order,
      current: e.current,
      enabled: e.enabled,
    },
    display: {
      title: `${e.role} · ${e.company}`,
      subtitle: e.bulletsList[0],
      meta: `${e.startDate} – ${e.current ? "Aujourd'hui" : e.endDate ?? ""}`,
      badges: e.type ? [e.type] : undefined,
      disabled: !e.enabled,
    },
  }));

  return (
    <div>
      <PageHeader
        title="Expériences"
        description="Votre parcours professionnel."
      />
      <CrudSection
        items={items}
        fields={fields}
        saveAction={saveExperience}
        deleteAction={deleteExperience}
        addLabel="Nouvelle expérience"
        entityLabel="expérience"
        emptyText="Aucune expérience pour le moment."
      />
    </div>
  );
}
