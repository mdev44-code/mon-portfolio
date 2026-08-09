import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getSkills } from "@/lib/data";
import { saveSkill, deleteSkill } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const categories = [
  "Backend",
  "Frontend",
  "Mobile",
  "Base de données",
  "DevOps",
  "Outils",
  "Langages",
];

const fields: CrudField[] = [
  { name: "name", label: "Nom", type: "text", required: true, placeholder: "FastAPI" },
  {
    name: "category",
    label: "Catégorie",
    type: "select",
    options: categories.map((c) => ({ value: c, label: c })),
  },
  { name: "level", label: "Niveau (0-100)", type: "number", min: 0, max: 100 },
  {
    name: "icon",
    label: "Logo (slug)",
    type: "text",
    placeholder: "react, docker, nextdotjs…",
    help: "Slug du logo (simple-icons). Laissez vide : deviné d'après le nom.",
  },
  { name: "order", label: "Position", type: "number", min: 0 },
  { name: "enabled", label: "Visible sur le site", type: "switch", full: true },
];

export default async function CompetencesPage() {
  const skills = await getSkills(false);

  const items = skills.map((s) => ({
    id: s.id,
    values: {
      name: s.name,
      category: s.category,
      level: s.level,
      icon: s.icon ?? "",
      order: s.order,
      enabled: s.enabled,
    },
    display: {
      title: `${s.icon ? s.icon + " " : ""}${s.name}`,
      meta: `${s.category} · ${s.level}%`,
      disabled: !s.enabled,
    },
  }));

  return (
    <div>
      <PageHeader
        title="Compétences"
        description="Votre stack technique, regroupée par catégorie."
      />
      <CrudSection
        items={items}
        fields={fields}
        saveAction={saveSkill}
        deleteAction={deleteSkill}
        addLabel="Nouvelle compétence"
        entityLabel="compétence"
        emptyText="Aucune compétence pour le moment."
      />
    </div>
  );
}
