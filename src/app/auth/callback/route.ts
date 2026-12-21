import { NextResponse, type NextRequest } from "next/server";
import { isPortfolioAdminRole } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function safeNextPath(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/dashboard";
  return value;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const destination = safeNextPath(request.nextUrl.searchParams.get("next"));
  if (!code) return NextResponse.redirect(new URL("/login?error=link", request.url));

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return NextResponse.redirect(new URL("/login?error=link", request.url));

    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !isPortfolioAdminRole(user.app_metadata)) {
      await supabase.auth.signOut();
      return NextResponse.redirect(new URL("/login?error=owner", request.url));
    }
    return NextResponse.redirect(new URL(destination, request.url));
  } catch {
    return NextResponse.redirect(new URL("/login?error=setup", request.url));
  }
}
