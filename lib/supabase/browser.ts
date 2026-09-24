import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/**
 * The browser's client, used for the one thing that cannot go through a Server
 * Action: uploading a photo straight to Storage. It runs as the signed-in admin
 * (the session lives in cookies), so the bucket's own policy decides who may
 * write, and it sidesteps the request body limit a Server Action has.
 */
export function createBrowserSupabase(): SupabaseClient<Database> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars are not set");
  return createBrowserClient<Database>(url, key);
}
