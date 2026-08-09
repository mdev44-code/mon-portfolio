import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getProjects } from "@/lib/data";
import { saveProject, deleteProject } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const fields: CrudField[] = [
  { name: "title", label: "Titre", type: "text", required: true, full: true, placeholder: "Nom du projet" },
  { name: "description", label: "Description courte", type: "textarea", required: true, rows: 2 },
  { name: "content", label: "Description détaillée", type: "textarea", rows: 4 },
  { name: "imageUrl", label: "Image (URL)", type: "url", placeholder: "https://…", help: "Optionnel — laissez vide pour un visuel par défaut." },
  { name: "tags", label: "Technologies", type: "text", placeholder: "FastAPI, PostgreSQL, Docker", help: "Séparées par des virgules." },
  { name: "demoUrl", label: "Lien démo", type: "url", placeholder: "https://…" },
  { name: "repoUrl", label: "Lien code (GitHub)", type: "url", placeholder: "https://github.com/…" },
  { name: "order", label: "Position", type: "number", min: 0 },
  { name: "featured", label: "Coup de cœur (mis en avant)", type: "switch", full: true },
  { name: "enabled", label: "Visible sur le site", type: "switch", full: true },
];

export default async function ProjetsPage() {
  const projects = await getProjects(false);

  const items = projects.map((p) => ({
    id: p.id,
    values: {
      title: p.title,
      description: p.description,
      content: p.content ?? "",
      imageUrl: p.imageUrl ?? "",
      tags: p.tagsList.join(", "),
      demoUrl: p.demoUrl ?? "",
      repoUrl: p.repoUrl ?? "",
      order: p.order,
      featured: p.featured,
      enabled: p.enabled,
    },
    display: {
      title: p.title,
      subtitle: p.description,
      badges: p.tagsList,
      meta: p.featured ? "★ Coup de cœur" : undefined,
      disabled: !p.enabled,
    },
  }));

  return (
    <div>
      <PageHeader
        title="Projets"
        description="Ajoutez, modifiez ou masquez vos réalisations."
      />
      <CrudSection
        items={items}
        fields={fields}
        saveAction={saveProject}
        deleteAction={deleteProject}
        addLabel="Nouveau projet"
        entityLabel="projet"
        emptyText="Aucun projet. Ajoutez votre première réalisation !"
      />
    </div>
  );
}
