import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { getPublishedPortfolio } from "@/lib/portfolio-repository";

export const instant = false;

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getPublishedPortfolio();
  const project = content.projects.items.find((item) => item.visible && item.slug === slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return {
    title: project.seoTitle || `${project.title} · ${content.profile.name}`,
    description: project.seoDescription || project.summary || content.seo.description,
    openGraph: {
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.summary,
      type: "article",
      images: project.coverImage ? [project.coverImage] : content.seo.shareImage ? [content.seo.shareImage] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const content = await getPublishedPortfolio();
  const project = content.projects.items.find((item) => item.visible && item.slug === slug);
  if (!project) notFound();
  return <ProjectDetail content={content} project={project} />;
}
