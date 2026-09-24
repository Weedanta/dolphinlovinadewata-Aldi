import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "./database.types";

/**
 * Runs on every /admin request from proxy.ts. Its two jobs are to keep the
 * session alive (an expired access token is refreshed here, and the new cookie
 * is handed both to the page that renders next and to the browser) and to send
 * a visitor with no session to the login page before anything renders.
 *
 * That redirect is a convenience, not the security boundary. The panel layout
 * checks the admins list and Row Level Security checks every write, so a
 * forged cookie gets nowhere even if this function is skipped.
 *
 * A signed-in visitor on the login page is deliberately left alone: the page
 * itself moves an admin along and explains to anyone else why they cannot
 * enter, and redirecting here would bounce that explanation in a loop.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([header, value]) =>
          response.headers.set(header, value),
        );
      },
    },
  });

  // Nothing may run between creating the client and this call: it is what
  // refreshes the token, and skipping it logs people out at random.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  if (!user && pathname !== "/admin/login") {
    const login = request.nextUrl.clone();
    login.pathname = "/admin/login";
    login.search = "";
    const redirect = NextResponse.redirect(login);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}
