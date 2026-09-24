import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Database } from "./database.types";

/**
 * The client for everything the admin panel does on the server: it carries the
 * signed-in admin's own session, so Row Level Security decides what is allowed
 * and no service-role key exists anywhere in the app.
 *
 * A new client is made per call. It reads and writes the session cookies, so it
 * must not be kept in a module-level variable shared between requests.
 */
export async function createServerSupabase(): Promise<SupabaseClient<Database>> {
  // Read the cookies first: that is what marks an admin page as per request, so
  // the build never tries to prerender one and never needs the env vars to do it.
  const cookieStore = await cookies();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars are not set");

  return createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component, which cannot write cookies. The
          // proxy refreshes the session on every /admin request, so this is fine.
        }
      },
    },
  });
}

/**
 * Who is asking, checked against the Auth server rather than trusted from the
 * cookie (a cookie can be forged, a verified user cannot), and whether they are
 * on the admins list. RLS enforces the same rule on every write; this is what
 * lets the pages decide what to show.
 */
export async function getSessionAdmin() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, isAdmin: false };

  const { data } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  return { supabase, user, isAdmin: Boolean(data) };
}

/** The gate in front of every admin page and every admin Server Action. */
export async function requireAdmin() {
  const session = await getSessionAdmin();
  if (!session.user) redirect("/admin/login");
  if (!session.isAdmin) redirect("/admin/login?e=forbidden");
  return {
    supabase: session.supabase,
    userId: session.user.id,
    email: session.user.email ?? "",
  };
}
