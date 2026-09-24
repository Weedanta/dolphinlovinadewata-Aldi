import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdmin } from "@/lib/supabase/server";

/**
 * The gate for everything under /admin except the login page. It checks the
 * session with the Auth server and the admins list on every request, so a page
 * is never rendered for someone who is not an admin, whatever the proxy did.
 */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { email } = await requireAdmin();

  return (
    <div className="flex min-h-dvh flex-1 flex-col lg:flex-row">
      <AdminSidebar email={email} />
      <main id="content" className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
