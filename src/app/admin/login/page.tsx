import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { LoginForm } from "./login-form";
import { BackgroundGrid } from "@/components/site/background-grid";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin");
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <BackgroundGrid />
      <LoginForm />
    </div>
  );
}
