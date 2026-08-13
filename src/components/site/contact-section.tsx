"use client";

import { useActionState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";
import { SectionWrapper } from "./section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendMessage, type ContactState } from "@/lib/actions/contact";

const initialState: ContactState = { ok: false };

export function ContactSection({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string | null;
}) {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      toast.success("Message envoyé ! Je vous réponds au plus vite. 🙌");
      formRef.current?.reset();
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <SectionWrapper id="contact" eyebrow="Contact" title={title} subtitle={subtitle}>
      <motion.form
        ref={formRef}
        action={formAction}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto w-full max-w-2xl space-y-4 rounded-2xl border border-border bg-card/50 p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom" name="name" errors={state.fieldErrors?.name}>
            <Input name="name" placeholder="Votre nom" required />
          </Field>
          <Field label="Email" name="email" errors={state.fieldErrors?.email}>
            <Input name="email" type="email" placeholder="vous@email.com" required />
          </Field>
        </div>
        <Field label="Sujet" name="subject" errors={state.fieldErrors?.subject}>
          <Input name="subject" placeholder="Sujet (optionnel)" />
        </Field>
        <Field label="Message" name="body" errors={state.fieldErrors?.body}>
          <Textarea
            name="body"
            placeholder="Décrivez votre projet ou votre demande…"
            rows={5}
            required
          />
        </Field>
        <Button type="submit" size="lg" disabled={pending} className="w-full rounded-full">
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Envoi…
            </>
          ) : (
            <>
              <Send className="size-4" /> Envoyer le message
            </>
          )}
        </Button>
      </motion.form>
    </SectionWrapper>
  );
}

function Field({
  label,
  name,
  errors,
  children,
}: {
  label: string;
  name: string;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children}
      {errors?.[0] && <p className="text-xs text-destructive">{errors[0]}</p>}
    </div>
  );
}
