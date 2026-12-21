import type { Metadata } from "next";
import { connection } from "next/server";
import PortfolioRenderer from "@/components/portfolio/PortfolioRenderer";
import { requirePortfolioAdminPage } from "@/lib/admin-auth";
import { DEFAULT_PORTFOLIO } from "@/data/default-portfolio";
import { normalizePortfolioContent } from "@/lib/portfolio-content";

export const instant = false;

export const metadata: Metadata = {
  title: "Draft preview",
  robots: { index: false, follow: false },
};

export default async function DashboardPreviewPage() {
  await connection();
  const { supabase } = await requirePortfolioAdminPage();
  const { data, error } = await supabase.from("portfolio_drafts").select("content").eq("id", "main").maybeSingle();
  const content = error || !data?.content ? DEFAULT_PORTFOLIO : normalizePortfolioContent(data.content);
  return <PortfolioRenderer content={content} preview />;
}
