import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { AdminShell } from "@/components/AdminShell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const db = getDb();
  const unreadInquiries = Number(db.prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'baru'").get()?.c ?? 0);
  const webUrl = process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000";

  return (
    <AdminShell user={session} unreadInquiries={unreadInquiries} webUrl={webUrl}>
      {children}
    </AdminShell>
  );
}
