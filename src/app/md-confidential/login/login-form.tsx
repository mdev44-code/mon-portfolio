"use client";

import { useActionState } from "react";
import { motion } from "motion/react";
import { Lock, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { login, type LoginState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    {}
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm rounded-2xl border border-border glass p-8 shadow-xl"
    >
      <div className="mb-6 flex flex-col items-center text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <Lock className="size-6" />
        </span>
        <h1 className="mt-4 font-heading text-2xl font-bold">Espace admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Connectez-vous pour gérer votre portfolio.
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="password">Mot de passe</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoFocus
            required
          />
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
        </div>
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Connexion…
            </>
          ) : (
            "Se connecter"
          )}
        </Button>
      </form>

      <Link
        href="/"
        className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Retour au site
      </Link>
    </motion.div>
  );
}
