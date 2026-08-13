import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getProjects } from "@/lib/data";
import { saveProject, deleteProject } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const categories = [
  { value: "personnel", label: "Personnel" },
  { value: "professionnel", label: "Professionnel" },
  { value: "academique", label: "Académique" },
];

const fields: CrudField[] = [
  { name: "title", label: "Titre", type: "text", required: true, full: true, placeholder: "Nom du projet" },
  { name: "description", label: "Description courte", type: "textarea", required: true, rows: 2 },
  { name: "content", label: "Description détaillée", type: "textarea", rows: 4 },
  { name: "category", label: "Catégorie", type: "select", options: categories },
  { name: "imageUrl", label: "Image (URL)", type: "url", placeholder: "https://…", help: "Optionnel — laissez vide pour un visuel par défaut." },
  { name: "tags", label: "Technologies", type: "text", placeholder: "FastAPI, PostgreSQL, Docker", help: "Séparées par des virgules." },
  { name: "demoUrl", label: "Lien de l'app (prod)", type: "url", placeholder: "https://…", help: "Bouton « Voir ». Laissez vide si l'app n'est pas publiée." },
  { name: "repoUrl", label: "Lien code (GitHub)", type: "url", placeholder: "https://github.com/…", help: "Bouton « GitHub ». Laissez vide pour le masquer." },
  { name: "order", label: "Position", type: "number", min: 0 },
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
      category: p.category ?? "personnel",
      tags: p.tagsList.join(", "),
      demoUrl: p.demoUrl ?? "",
      repoUrl: p.repoUrl ?? "",
      order: p.order,
      enabled: p.enabled,
    },
    display: {
      title: p.title,
      subtitle: p.description,
      badges: p.tagsList,
      meta: categories.find((c) => c.value === p.category)?.label,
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
