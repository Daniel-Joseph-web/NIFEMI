import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getPortfolioAdminSession } from "@/lib/admin-auth";
import { isSameOriginRequest } from "@/lib/request-security";
import { validatePortfolioContent } from "@/lib/portfolio-content";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });

  const session = await getPortfolioAdminSession();
  if (!session) return NextResponse.json({ error: "Not authorized." }, { status: 401 });

  const { data: draft, error: draftError } = await session.supabase
    .from("portfolio_drafts")
    .select("content")
    .eq("id", "main")
    .maybeSingle();
  if (draftError) return NextResponse.json({ error: "Could not load the saved draft." }, { status: 500 });
  if (!draft?.content) return NextResponse.json({ error: "Save a draft before publishing." }, { status: 400 });

  try {
    const content = validatePortfolioContent(draft.content);
    const publishedAt = new Date().toISOString();
    const { error } = await session.supabase.from("portfolio_published").upsert({
      id: "main",
      content,
      published_at: publishedAt,
    });
    if (error) throw error;
    revalidatePath("/");
    revalidatePath("/work/[slug]", "page");
    return NextResponse.json({ ok: true, publishedAt });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not publish the portfolio.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
