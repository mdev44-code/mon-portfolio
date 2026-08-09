"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type CrudField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "url" | "email" | "switch" | "select";
  placeholder?: string;
  help?: string;
  required?: boolean;
  full?: boolean;
  min?: number;
  max?: number;
  rows?: number;
  options?: { value: string; label: string }[];
};

export type CrudItem = {
  id: number;
  values: Record<string, string | number | boolean | null | undefined>;
  display: {
    title: string;
    subtitle?: string;
    meta?: string;
    badges?: string[];
    disabled?: boolean;
  };
};

export function CrudSection({
  items,
  fields,
  saveAction,
  deleteAction,
  addLabel = "Ajouter",
  entityLabel = "élément",
  emptyText = "Aucun élément pour le moment.",
}: {
  items: CrudItem[];
  fields: CrudField[];
  saveAction: (fd: FormData) => Promise<void>;
  deleteAction: (id: number) => Promise<void>;
  addLabel?: string;
  entityLabel?: string;
  emptyText?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CrudItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, startDelete] = useTransition();

  const openNew = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (item: CrudItem) => {
    setEditing(item);
    setOpen(true);
  };

  async function handleSave(fd: FormData) {
    setSaving(true);
    try {
      await saveAction(fd);
      setOpen(false);
      toast.success(editing ? "Modifié avec succès." : "Ajouté avec succès.");
      router.refresh();
    } catch {
      toast.error("Erreur lors de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  }

  function handleDelete(id: number) {
    if (!confirm(`Supprimer cet ${entityLabel} ? Cette action est définitive.`))
      return;
    startDelete(async () => {
      try {
        await deleteAction(id);
        toast.success("Supprimé.");
        router.refresh();
      } catch {
        toast.error("Erreur lors de la suppression.");
      }
    });
  }

  const v = editing?.values ?? {};

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button onClick={openNew} className="gap-2">
          <Plus className="size-4" /> {addLabel}
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
          {emptyText}
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 ${
                  item.display.disabled ? "opacity-60" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <GripVertical className="size-4 shrink-0 text-muted-foreground/40" />
                    <span className="font-medium">{item.display.title}</span>
                    {item.display.meta && (
                      <span className="text-xs text-muted-foreground">
                        {item.display.meta}
                      </span>
                    )}
                    {item.display.disabled && (
                      <Badge variant="outline" className="text-xs">
                        Masqué
                      </Badge>
                    )}
                  </div>
                  {item.display.subtitle && (
                    <p className="mt-1 line-clamp-2 pl-6 text-sm text-muted-foreground">
                      {item.display.subtitle}
                    </p>
                  )}
                  {item.display.badges && item.display.badges.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 pl-6">
                      {item.display.badges.map((b) => (
                        <Badge key={b} variant="secondary" className="text-xs">
                          {b}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => openEdit(item)}
                    aria-label="Modifier"
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(item.id)}
                    disabled={pendingDelete}
                    aria-label="Supprimer"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Modifier" : "Ajouter"} — {entityLabel}
            </DialogTitle>
            <DialogDescription>
              Remplissez les champs puis enregistrez.
            </DialogDescription>
          </DialogHeader>

          <form
            key={editing?.id ?? "new"}
            action={handleSave}
            className="grid gap-4 sm:grid-cols-2"
          >
            <input type="hidden" name="id" value={editing?.id ?? 0} />

            {fields.map((f) => (
              <div
                key={f.name}
                className={`space-y-1.5 ${f.full || f.type === "textarea" ? "sm:col-span-2" : ""}`}
              >
                {f.type !== "switch" && <Label htmlFor={f.name}>{f.label}</Label>}

                {f.type === "textarea" ? (
                  <Textarea
                    id={f.name}
                    name={f.name}
                    placeholder={f.placeholder}
                    required={f.required}
                    rows={f.rows ?? 3}
                    defaultValue={(v[f.name] as string) ?? ""}
                  />
                ) : f.type === "switch" ? (
                  <div className="flex items-center justify-between rounded-lg border border-border p-3">
                    <Label htmlFor={f.name}>{f.label}</Label>
                    <Switch
                      id={f.name}
                      name={f.name}
                      defaultChecked={
                        editing ? Boolean(v[f.name]) : f.name === "enabled"
                      }
                    />
                  </div>
                ) : f.type === "select" ? (
                  <Select
                    name={f.name}
                    defaultValue={
                      (v[f.name] as string) ?? f.options?.[0]?.value ?? ""
                    }
                  >
                    <SelectTrigger id={f.name} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {f.options?.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={f.name}
                    name={f.name}
                    type={f.type === "number" ? "number" : f.type === "email" ? "email" : "text"}
                    placeholder={f.placeholder}
                    required={f.required}
                    min={f.min}
                    max={f.max}
                    defaultValue={
                      v[f.name] !== undefined && v[f.name] !== null
                        ? String(v[f.name])
                        : f.type === "number"
                          ? "0"
                          : ""
                    }
                  />
                )}

                {f.help && (
                  <p className="text-xs text-muted-foreground">{f.help}</p>
                )}
              </div>
            ))}

            <DialogFooter className="sm:col-span-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Annuler
              </Button>
              <Button type="submit" disabled={saving}>
                {saving && <Loader2 className="size-4 animate-spin" />}
                Enregistrer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
