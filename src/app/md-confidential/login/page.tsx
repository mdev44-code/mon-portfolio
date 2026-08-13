import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { LoginForm } from "./login-form";
import { BackgroundGrid } from "@/components/site/background-grid";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Connexion",
  robots: { index: false, follow: false, nocache: true },
};

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/md-confidential");
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <BackgroundGrid />
      <LoginForm />
    </div>
  );
}
