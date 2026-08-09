"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, MailOpen, Trash2, Reply } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { markMessageRead, deleteMessage } from "@/lib/actions/admin";

type Message = {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  body: string;
  read: boolean;
  createdAt: Date;
};

export function MessagesList({ initial }: { initial: Message[] }) {
  const router = useRouter();
  const [messages, setMessages] = useState(initial);
  const [, startTransition] = useTransition();

  function toggleRead(m: Message) {
    const read = !m.read;
    setMessages((prev) =>
      prev.map((x) => (x.id === m.id ? { ...x, read } : x))
    );
    startTransition(async () => {
      await markMessageRead(m.id, read);
      router.refresh();
    });
  }

  function remove(id: number) {
    if (!confirm("Supprimer ce message ?")) return;
    setMessages((prev) => prev.filter((x) => x.id !== id));
    startTransition(async () => {
      await deleteMessage(id);
      toast.success("Message supprimé.");
      router.refresh();
    });
  }

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
        Aucun message pour le moment.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`rounded-xl border p-4 transition-colors ${
            m.read ? "border-border bg-card" : "border-primary/40 bg-primary/5"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium">{m.name}</span>
                {!m.read && <Badge className="text-xs">Nouveau</Badge>}
              </div>
              <a
                href={`mailto:${m.email}`}
                className="text-sm text-primary hover:underline"
              >
                {m.email}
              </a>
            </div>
            <span className="text-xs text-muted-foreground">
              {new Date(m.createdAt).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          {m.subject && (
            <p className="mt-2 font-medium">{m.subject}</p>
          )}
          <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">
            {m.body}
          </p>

          <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
            <Button
              render={
                <a
                  href={`mailto:${m.email}?subject=Re: ${m.subject ?? "Votre message"}`}
                />
              }
              nativeButton={false}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Reply className="size-4" /> Répondre
            </Button>
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => toggleRead(m)}>
              {m.read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
              {m.read ? "Marquer non lu" : "Marquer lu"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto gap-2 text-muted-foreground hover:text-destructive"
              onClick={() => remove(m.id)}
            >
              <Trash2 className="size-4" /> Supprimer
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
