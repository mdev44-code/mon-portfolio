import { PageHeader } from "@/components/admin/page-header";
import { MessagesList } from "@/components/admin/messages-list";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Messages"
        description="Les messages reçus via le formulaire de contact."
      />
      <MessagesList initial={messages} />
    </div>
  );
}
