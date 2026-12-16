import { AdminShell } from "@/components/admin/admin-shell";
import { getNewLeadCount } from "@/lib/admin-queries";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const [{ user }, newLeadCount] = await Promise.all([requireAdmin(), getNewLeadCount()]);

  return (
    <AdminShell userEmail={user.email ?? "admin"} newLeadCount={newLeadCount}>
      {children}
    </AdminShell>
  );
}
