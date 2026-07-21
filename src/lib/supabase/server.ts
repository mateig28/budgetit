import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

/**
 * Client Supabase pentru server (Server Components, Route Handlers, Server Actions).
 * În Next 15 `cookies()` este async, deci funcția este async.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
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
          // Apelat dintr-un Server Component (nu poate seta cookies).
          // Se poate ignora: middleware-ul reîmprospătează sesiunea la fiecare request.
        }
      },
    },
  });
}
