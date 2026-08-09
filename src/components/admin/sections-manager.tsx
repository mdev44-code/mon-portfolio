"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers";
import { toast } from "sonner";
import { GripVertical, Pencil, Loader2, Eye, EyeOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { reorderSections, toggleSection, updateSection } from "@/lib/actions/admin";

type Section = {
  id: number;
  key: string;
  title: string;
  subtitle: string | null;
  enabled: boolean;
  order: number;
};

export function SectionsManager({ initial }: { initial: Section[] }) {
  const router = useRouter();
  const [sections, setSections] = useState(initial);
  const [editing, setEditing] = useState<Section | null>(null);
  const [saving, setSaving] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  async function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sections.findIndex((s) => s.id === active.id);
    const newIndex = sections.findIndex((s) => s.id === over.id);
    const next = arrayMove(sections, oldIndex, newIndex);
    setSections(next);

    try {
      await reorderSections(next.map((s) => s.id));
      toast.success("Ordre mis à jour.");
      router.refresh();
    } catch {
      toast.error("Impossible de réordonner.");
      setSections(sections);
    }
  }

  async function onToggle(section: Section, enabled: boolean) {
    setSections((prev) =>
      prev.map((s) => (s.id === section.id ? { ...s, enabled } : s))
    );
    try {
      await toggleSection(section.id, enabled);
      toast.success(enabled ? "Section affichée." : "Section masquée.");
      router.refresh();
    } catch {
      toast.error("Erreur.");
      setSections((prev) =>
        prev.map((s) => (s.id === section.id ? { ...s, enabled: !enabled } : s))
      );
    }
  }

  async function onSaveEdit(fd: FormData) {
    setSaving(true);
    try {
      await updateSection(fd);
      const title = String(fd.get("title"));
      const subtitle = String(fd.get("subtitle"));
      setSections((prev) =>
        prev.map((s) =>
          s.id === editing?.id ? { ...s, title, subtitle } : s
        )
      );
      setEditing(null);
      toast.success("Section modifiée.");
      router.refresh();
    } catch {
      toast.error("Erreur.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="mb-4 rounded-xl border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        <p>
          Glissez-déposez pour réordonner les sections. Le curseur{" "}
          <GripVertical className="inline size-4 align-text-bottom" /> permet de
          déplacer. La section <strong>Accueil (Hero)</strong> reste toujours en
          premier et n&apos;est pas modifiable ici.
        </p>
      </div>

      {/* Hero fixe */}
      <div className="mb-3 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4">
        <span className="grid size-8 place-items-center rounded-lg bg-primary/20 text-xs font-bold text-primary">
          1
        </span>
        <div className="flex-1">
          <p className="font-medium">Accueil (Hero)</p>
          <p className="text-xs text-muted-foreground">
            Section fixe — toujours affichée en haut.
          </p>
        </div>
        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
          Fixe
        </span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
        modifiers={[restrictToVerticalAxis, restrictToParentElement]}
      >
        <SortableContext
          items={sections.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {sections.map((section, i) => (
              <SortableRow
                key={section.id}
                section={section}
                index={i + 2}
                onToggle={onToggle}
                onEdit={() => setEditing(section)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier la section</DialogTitle>
          </DialogHeader>
          {editing && (
            <form action={onSaveEdit} className="space-y-4">
              <input type="hidden" name="id" value={editing.id} />
              <div className="space-y-1.5">
                <Label htmlFor="title">Titre</Label>
                <Input id="title" name="title" defaultValue={editing.title} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subtitle">Sous-titre</Label>
                <Input
                  id="subtitle"
                  name="subtitle"
                  defaultValue={editing.subtitle ?? ""}
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="size-4 animate-spin" />}
                  Enregistrer
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function SortableRow({
  section,
  index,
  onToggle,
  onEdit,
}: {
  section: Section;
  index: number;
  onToggle: (s: Section, enabled: boolean) => void;
  onEdit: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 rounded-xl border border-border bg-card p-4 ${
        isDragging ? "shadow-lg" : ""
      } ${!section.enabled ? "opacity-60" : ""}`}
    >
      <button
        type="button"
        className="cursor-grab touch-none text-muted-foreground hover:text-foreground active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Déplacer"
      >
        <GripVertical className="size-5" />
      </button>
      <span className="grid size-8 place-items-center rounded-lg bg-secondary text-xs font-bold text-muted-foreground">
        {index}
      </span>
      <div className="flex-1">
        <p className="font-medium">{section.title}</p>
        {section.subtitle && (
          <p className="text-xs text-muted-foreground">{section.subtitle}</p>
        )}
      </div>
      <Button variant="ghost" size="icon" onClick={onEdit} aria-label="Modifier">
        <Pencil className="size-4" />
      </Button>
      <div className="flex items-center gap-2">
        {section.enabled ? (
          <Eye className="size-4 text-primary" />
        ) : (
          <EyeOff className="size-4 text-muted-foreground" />
        )}
        <Switch
          checked={section.enabled}
          onCheckedChange={(v) => onToggle(section, v)}
          aria-label="Activer/désactiver"
        />
      </div>
    </div>
  );
}
