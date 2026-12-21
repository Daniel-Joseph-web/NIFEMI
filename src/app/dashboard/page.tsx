import type { Metadata } from "next";
import { connection } from "next/server";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { requirePortfolioAdminPage } from "@/lib/admin-auth";
import { DEFAULT_PORTFOLIO } from "@/data/default-portfolio";
import { normalizePortfolioContent } from "@/lib/portfolio-content";

export const instant = false;

export const metadata: Metadata = {
  title: "Portfolio content studio",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  await connection();
  const { supabase, user } = await requirePortfolioAdminPage();
  const [{ data: draft }, { data: published }] = await Promise.all([
    supabase.from("portfolio_drafts").select("content, updated_at").eq("id", "main").maybeSingle(),
    supabase.from("portfolio_published").select("published_at").eq("id", "main").maybeSingle(),
  ]);

  return (
    <AdminDashboard
      initialContent={normalizePortfolioContent(draft?.content ?? DEFAULT_PORTFOLIO)}
      updatedAt={draft?.updated_at ?? null}
      publishedAt={published?.published_at ?? null}
      ownerEmail={user.email ?? "Portfolio owner"}
    />
  );
}
