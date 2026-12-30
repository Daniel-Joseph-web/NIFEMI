import { NextResponse } from "next/server";
import { validatePortfolioContent } from "@/lib/portfolio-content";
import { getPortfolioAdminSession } from "@/lib/admin-auth";
import { isSameOriginRequest } from "@/lib/request-security";

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });

  const session = await getPortfolioAdminSession();
  if (!session) return NextResponse.json({ error: "Not authorized." }, { status: 401 });

  try {
    const raw = await request.text();
    if (raw.length > 500_000) return NextResponse.json({ error: "Draft is too large to save." }, { status: 413 });
    const content = validatePortfolioContent(JSON.parse(raw));
    const { error } = await session.supabase.from("portfolio_drafts").upsert({
      id: "main",
      content,
      updated_at: new Date().toISOString(),
    });
    if (error) throw error;
    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save the draft.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
