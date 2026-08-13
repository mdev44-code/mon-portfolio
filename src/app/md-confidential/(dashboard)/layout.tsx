import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AdminSidebar } from "@/components/admin/sidebar";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

// Ne jamais indexer / suivre l'espace admin.
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAuthenticated())) redirect("/md-confidential/login");

  const unread = await prisma.message.count({ where: { read: false } });

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <AdminSidebar unread={unread} />
      <div className="flex-1 md:pl-64">
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
