import "server-only";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdminConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) return null;
  return { url, serviceRoleKey };
}

export function hasSupabaseAdminConfig(): boolean {
  return getSupabaseAdminConfig() !== null;
}

export function createSupabaseAdminClient() {
  const config = getSupabaseAdminConfig();
  if (!config) throw new Error("Supabase server credentials are not configured.");

  return createClient(config.url, config.serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}
