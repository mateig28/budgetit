import { createBrowserClient } from "@supabase/ssr";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

/**
 * Client Supabase pentru browser (Client Components).
 * Folosește cookie storage prin @supabase/ssr, deci sesiunea e partajată cu serverul.
 */
export function createClient() {
  return createBrowserClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
}
