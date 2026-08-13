import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getServices } from "@/lib/data";
import { saveService, deleteService } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const icons = [
  { value: "Server", label: "🖥️ Serveur / API" },
  { value: "Boxes", label: "📦 Architecture" },
  { value: "Smartphone", label: "📱 Mobile" },
  { value: "Rocket", label: "🚀 DevOps / Déploiement" },
  { value: "Database", label: "🗄️ Base de données" },
  { value: "ShieldCheck", label: "🛡️ Sécurité" },
  { value: "Code2", label: "💻 Développement" },
  { value: "Cog", label: "⚙️ Autre" },
];

const fields: CrudField[] = [
  { name: "title", label: "Titre", type: "text", required: true, full: true, placeholder: "Conception d'API REST" },
  { name: "description", label: "Description", type: "textarea", required: true, rows: 3 },
  { name: "icon", label: "Icône", type: "select", options: icons },
  { name: "order", label: "Position", type: "number", min: 0 },
  { name: "enabled", label: "Visible sur le site", type: "switch", full: true },
];

export default async function ServicesPage() {
  const services = await getServices(false);

  const items = services.map((s) => ({
    id: s.id,
    values: {
      title: s.title,
      description: s.description,
      icon: s.icon ?? "Cog",
      order: s.order,
      enabled: s.enabled,
    },
    display: {
      title: s.title,
      subtitle: s.description,
      disabled: !s.enabled,
    },
  }));

  return (
    <div>
      <PageHeader
        title="Services"
        description="Ce que vous proposez à vos clients."
      />
      <CrudSection
        items={items}
        fields={fields}
        saveAction={saveService}
        deleteAction={deleteService}
        addLabel="Nouveau service"
        entityLabel="service"
        emptyText="Aucun service pour le moment."
      />
    </div>
  );
}
