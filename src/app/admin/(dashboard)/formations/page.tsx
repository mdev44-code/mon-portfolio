import { PageHeader } from "@/components/admin/page-header";
import { CrudSection, type CrudField } from "@/components/admin/crud-section";
import { getCertifications } from "@/lib/data";
import { saveCertification, deleteCertification } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const fields: CrudField[] = [
  {
    name: "kind",
    label: "Type",
    type: "select",
    options: [
      { value: "formation", label: "Formation / Diplôme" },
      { value: "certification", label: "Certification" },
    ],
  },
  { name: "title", label: "Intitulé", type: "text", required: true, full: true, placeholder: "Licence en Génie Logiciel" },
  { name: "institution", label: "Établissement / Organisme", type: "text", required: true, placeholder: "ISI Keur Massar" },
  { name: "date", label: "Date", type: "text", required: true, placeholder: "Décembre 2025" },
  { name: "description", label: "Description", type: "textarea", rows: 2 },
  { name: "url", label: "Lien (certificat…)", type: "url", placeholder: "https://…" },
  { name: "order", label: "Position", type: "number", min: 0 },
  { name: "enabled", label: "Visible sur le site", type: "switch", full: true },
];

export default async function FormationsPage() {
  const certs = await getCertifications(false);

  const items = certs.map((c) => ({
    id: c.id,
    values: {
      kind: c.kind,
      title: c.title,
      institution: c.institution,
      date: c.date,
      description: c.description ?? "",
      url: c.url ?? "",
      order: c.order,
      enabled: c.enabled,
    },
    display: {
      title: c.title,
      subtitle: c.description ?? undefined,
      meta: `${c.institution} · ${c.date}`,
      badges: [c.kind === "certification" ? "Certification" : "Formation"],
      disabled: !c.enabled,
    },
  }));

  return (
    <div>
      <PageHeader
        title="Formations & Certifications"
        description="Votre cursus et vos certifications."
      />
      <CrudSection
        items={items}
        fields={fields}
        saveAction={saveCertification}
        deleteAction={deleteCertification}
        addLabel="Ajouter"
        entityLabel="élément"
        emptyText="Aucune formation ou certification pour le moment."
      />
    </div>
  );
}
