import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { getFirebaseWebConfig } from "@/lib/firebase/config";
import { hasFirebaseAdminConfig } from "@/lib/firebase/admin";
import { hasSupabaseAdminConfig } from "@/lib/supabase/admin";

export const instant = false;

export const metadata: Metadata = {
  title: "Owner sign in",
  robots: { index: false, follow: false },
};

type LoginPageProps = { searchParams: Promise<{ setup?: string; error?: string; next?: string }> };

function safeNextPath(value: string | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/dashboard";
  return value;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const setupWarning = !getFirebaseWebConfig() || !hasFirebaseAdminConfig() || !hasSupabaseAdminConfig();
  return <LoginForm setupWarning={setupWarning} initialError={params.error ?? ""} nextPath={safeNextPath(params.next)} />;
}
