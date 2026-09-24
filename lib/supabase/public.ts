import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

export const CATALOG_TAG = "catalog";

/**
 * The client the public site reads the catalog with: the anon key, no session,
 * and every request tagged so an admin save can expire it.
 *
 * Caching is opt-in in this version of Next, and a request that carries an
 * authorization header (the anon key is one) is only cached when force-cache is
 * asked for, so it is asked for. The hour is a safety net: the normal way a
 * price reaches the site is the admin's save calling updateTag(CATALOG_TAG).
 *
 * The signal is dropped on purpose. A request carrying an AbortSignal opts out
 * of the Next data cache, the same trap lib/rates.ts documents.
 */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars are not set");

  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const { signal: _signal, ...rest } = init ?? {};
        void _signal;
        return fetch(input, {
          ...rest,
          cache: "force-cache",
          next: { revalidate: 3600, tags: [CATALOG_TAG] },
        });
      },
    },
  });
}
