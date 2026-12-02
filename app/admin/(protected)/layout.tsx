import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  isValidAdminSession,
} from "@/lib/admin-session";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  const validSession = await isValidAdminSession(
    session,
    process.env.ADMIN_SESSION_SECRET,
    process.env.ADMIN_USERNAME,
  );

  if (!validSession) redirect("/admin/login");

  return <AdminShell>{children}</AdminShell>;
}
