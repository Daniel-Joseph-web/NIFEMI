import { redirect } from "next/navigation";
import { isPortfolioAdminRole } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getPortfolioAdminSession() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user || !isPortfolioAdminRole(data.user.app_metadata)) return null;
    return { supabase, user: data.user };
  } catch {
    return null;
  }
}

export async function requirePortfolioAdminPage() {
  const session = await getPortfolioAdminSession();
  if (!session) redirect("/login");
  return session;
}
