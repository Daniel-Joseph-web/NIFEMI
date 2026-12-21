import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FIREBASE_SESSION_COOKIE, isPortfolioOwner } from "@/lib/firebase/config";
import { getFirebaseAdminAuth } from "@/lib/firebase/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function getPortfolioAdminSession() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(FIREBASE_SESSION_COOKIE)?.value;
    if (!sessionCookie) return null;

    const user = await getFirebaseAdminAuth().verifySessionCookie(sessionCookie, true);
    if (!isPortfolioOwner(user)) return null;

    return {
      supabase: createSupabaseAdminClient(),
      user: { id: user.uid, email: user.email ?? null },
    };
  } catch {
    return null;
  }
}

export async function requirePortfolioAdminPage() {
  const session = await getPortfolioAdminSession();
  if (!session) redirect("/login");
  return session;
}
