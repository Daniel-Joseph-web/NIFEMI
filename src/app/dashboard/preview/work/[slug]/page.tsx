import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { requirePortfolioAdminPage } from "@/lib/admin-auth";
import { DEFAULT_PORTFOLIO } from "@/data/default-portfolio";
import { normalizePortfolioContent } from "@/lib/portfolio-content";

export const instant = false;
export const metadata: Metadata = { title: "Draft project preview", robots: { index: false, follow: false } };

type PreviewProjectPageProps = { params: Promise<{ slug: string }> };

export default async function PreviewProjectPage({ params }: PreviewProjectPageProps) {
  await connection();
  const { slug } = await params;
  const { supabase } = await requirePortfolioAdminPage();
  const { data, error } = await supabase.from("portfolio_drafts").select("content").eq("id", "main").maybeSingle();
  const content = error || !data?.content ? DEFAULT_PORTFOLIO : normalizePortfolioContent(data.content);
  const project = content.projects.items.find((item) => item.visible && item.slug === slug);
  if (!project) notFound();
  return <ProjectDetail content={content} project={project} preview />;
}
