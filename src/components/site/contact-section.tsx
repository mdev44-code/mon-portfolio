"use client";

import { useActionState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send, Loader2, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { SectionWrapper } from "./section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendMessage, type ContactState } from "@/lib/actions/contact";
import type { Socials } from "@/lib/data";

const initialState: ContactState = { ok: false };

export function ContactSection({
  title,
  subtitle,
  email,
  phone,
  location,
  socials,
}: {
  title: string;
  subtitle?: string | null;
  email: string;
  phone?: string | null;
  location: string;
  socials: Socials;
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

  const contacts = [
    { icon: Mail, label: email, href: `mailto:${email}` },
    ...(phone ? [{ icon: Phone, label: phone, href: `tel:${phone.replace(/\s/g, "")}` }] : []),
    { icon: MapPin, label: location, href: undefined as string | undefined },
  ];

  return (
    <SectionWrapper id="contact" eyebrow="Contact" title={title} subtitle={subtitle}>
      <div className="grid gap-10 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <h3 className="font-heading text-xl font-semibold">
            Discutons de votre projet
          </h3>
          <p className="mt-2 text-muted-foreground">
            Une idée, une mission, une question ? Écrivez-moi, je réponds
            rapidement.
          </p>

          <div className="mt-6 space-y-3">
            {contacts.map((c, i) => {
              const content = (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card/50 p-3 transition-colors hover:border-primary/40">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <c.icon className="size-5" />
                  </span>
                  <span className="text-sm">{c.label}</span>
                </div>
              );
              return c.href ? (
                <a key={i} href={c.href}>
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}
          </div>

          <div className="mt-6 flex gap-2">
            {socials.github && (
              <SocialBtn href={socials.github}>
                <GithubIcon className="size-5" />
              </SocialBtn>
            )}
            {socials.linkedin && (
              <SocialBtn href={socials.linkedin}>
                <LinkedinIcon className="size-5" />
              </SocialBtn>
            )}
            {socials.website && (
              <SocialBtn href={socials.website}>
                <Globe className="size-5" />
              </SocialBtn>
            )}
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          action={formAction}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="space-y-4 rounded-2xl border border-border bg-card/50 p-6 lg:col-span-3"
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
      </div>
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

function SocialBtn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="grid size-11 place-items-center rounded-xl border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
    >
      {children}
    </a>
  );
}
