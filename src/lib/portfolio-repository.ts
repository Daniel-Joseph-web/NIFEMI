import { connection } from "next/server";
import { DEFAULT_PORTFOLIO } from "@/data/default-portfolio";
import { normalizePortfolioContent } from "@/lib/portfolio-content";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export async function getPublishedPortfolio() {
  await connection();
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_PORTFOLIO;

  const { data, error } = await supabase
    .from("portfolio_published")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error || !data?.content) {
    console.error("Could not load published portfolio content.", error?.message);
    return DEFAULT_PORTFOLIO;
  }

  return normalizePortfolioContent(data.content);
}
