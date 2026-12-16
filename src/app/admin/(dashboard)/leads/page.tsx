import { redirect } from "next/navigation";

export default async function AdminLeadsRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; id?: string }>;
}) {
  const { status, id } = await searchParams;
  const query = new URLSearchParams();
  if (status) query.set("status", status);
  if (id) query.set("id", id);
  const qs = query.toString();
  redirect(qs ? `/admin?${qs}` : "/admin");
}
