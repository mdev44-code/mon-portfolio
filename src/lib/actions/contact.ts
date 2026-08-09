"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2, "Nom trop court").max(120),
  email: z.string().email("Email invalide").max(200),
  subject: z.string().max(200).optional(),
  body: z.string().min(10, "Message trop court (10 caractères min.)").max(5000),
});

export type ContactState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject") || undefined,
    body: formData.get("body"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: "Veuillez corriger les champs.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.message.create({ data: parsed.data });
    return { ok: true };
  } catch {
    return { ok: false, error: "Une erreur est survenue. Réessayez." };
  }
}
