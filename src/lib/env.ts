/**
 * Acces centralizat la variabilele de mediu publice + helper de configurare.
 * Valorile NEXT_PUBLIC_* sunt inline-uite la build de Next, deci sunt sigure în client.
 */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * `true` doar dacă avem URL + anon key. Permite ca aplicația să pornească
 * (local sau pe Vercel) și înainte ca Supabase să fie configurat, afișând
 * un ecran de setup în loc să crape.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}
