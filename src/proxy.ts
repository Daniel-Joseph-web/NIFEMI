import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig, isPortfolioAdminRole } from "@/lib/supabase/config";

export async function proxy(request: NextRequest) {
  const apiRequest = request.nextUrl.pathname.startsWith("/api/admin");
  const config = getSupabaseConfig();
  if (!config) {
    if (apiRequest) return NextResponse.json({ error: "Dashboard authentication is not configured." }, { status: 503 });
    return NextResponse.redirect(new URL("/login?setup=1", request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isPortfolioAdminRole(user.app_metadata)) {
    if (apiRequest) return NextResponse.json({ error: "Not authorized." }, { status: 401 });
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};
