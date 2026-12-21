import type { Metadata } from "next";
import PortfolioRenderer from "@/components/portfolio/PortfolioRenderer";
import { getPublishedPortfolio } from "@/lib/portfolio-repository";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPublishedPortfolio();
  return {
    title: content.seo.title,
    description: content.seo.description,
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      type: "website",
      images: content.seo.shareImage ? [content.seo.shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
      images: content.seo.shareImage ? [content.seo.shareImage] : undefined,
    },
  };
}

export default async function Home() {
  const content = await getPublishedPortfolio();
  return <PortfolioRenderer content={content} />;
}
