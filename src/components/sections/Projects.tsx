import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderKanban } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { safeHref } from "@/lib/portfolio-utils";
import type { PortfolioContent, PortfolioProject } from "@/types/portfolio";

function ProjectCard({
  project,
  index,
  preview,
  livePreview,
  onPreviewProject,
}: {
  project: PortfolioProject;
  index: number;
  preview: boolean;
  livePreview: boolean;
  onPreviewProject?: (slug: string) => void;
}) {
  const href = preview
    ? `/dashboard/preview/work/${encodeURIComponent(project.slug)}`
    : `/work/${encodeURIComponent(project.slug)}`;

  return (
    <ScrollReveal delay={index * 0.08} amount={0.2}>
      <Link
        href={href}
        prefetch={!livePreview}
        onClick={livePreview && onPreviewProject ? (event) => { event.preventDefault(); onPreviewProject(project.slug); } : undefined}
        className="project-card group block overflow-hidden rounded-[var(--theme-radius)] border border-white/10 bg-white/[0.035] transition-all duration-300 hover:-translate-y-1 hover:border-accent-light/45 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
      >
        <div className="relative aspect-[1.6] overflow-hidden bg-white/5">
          {project.coverImage ? (
            <Image src={project.coverImage} alt={project.coverAlt || project.title} fill unoptimized sizes="(max-width: 767px) 92vw, (max-width: 1199px) 45vw, 36vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent/45 via-white/5 to-transparent"><FolderKanban size={36} aria-hidden="true" className="text-white/65" /></div>
          )}
          {project.featured && <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink">Featured</span>}
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 text-[9px] font-bold uppercase tracking-[0.15em] text-white/45"><span>{project.category || "Project"}</span>{project.year && <span>{project.year}</span>}</div>
          <h3 className="mt-3 text-xl font-extrabold tracking-[-0.04em] text-white sm:text-2xl">{project.title}</h3>
          {project.subtitle && <p className="mt-1 text-sm font-medium text-accent-light">{project.subtitle}</p>}
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/65">{project.summary}</p>
          <div className="mt-5 flex items-center justify-between gap-3"><span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-white/80">View project</span><ArrowUpRight size={16} aria-hidden="true" className="text-accent-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

export default function Projects({
  content,
  preview = false,
  livePreview = false,
  onPreviewProject,
}: {
  content: PortfolioContent;
  preview?: boolean;
  livePreview?: boolean;
  onPreviewProject?: (slug: string) => void;
}) {
  const visibleProjects = content.projects.items.filter((project) => project.visible);
  const focusVisible = content.sections.some((section) => section.id === "focus" && section.visible);

  return (
    <section id="projects" className="projects-editorial scroll-mt-20 bg-navy py-16 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="flex items-center gap-4 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-light sm:text-xs"><span>{content.projects.eyebrow}</span><span aria-hidden="true" className="h-px flex-1 bg-white/15" /><span className="hidden text-white/40 sm:inline">{content.projects.title}</span></ScrollReveal>

        {visibleProjects.length ? (
          <>
            <ScrollReveal className="mt-8 max-w-2xl" direction="left">
              <h2 className="font-serif text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">{content.projects.title}</h2>
              {content.projects.description && <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">{content.projects.description}</p>}
            </ScrollReveal>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">{visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} preview={preview} livePreview={livePreview} onPreviewProject={onPreviewProject} />)}</div>
          </>
        ) : (
          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-20">
            <ScrollReveal direction="left">
              <h2 className="max-w-[650px] font-serif text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">{content.projects.emptyTitle}</h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{content.projects.emptyDescription}</p>
              {content.projects.emptyLinkLabel && <a href={safeHref(content.projects.emptyLinkUrl)} target={content.projects.emptyLinkUrl.startsWith("http") ? "_blank" : undefined} rel={content.projects.emptyLinkUrl.startsWith("http") ? "noopener noreferrer" : undefined} className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light">{content.projects.emptyLinkLabel}<ArrowUpRight size={17} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>}
            </ScrollReveal>
            {focusVisible && <ScrollReveal direction="right" delay={0.08}><p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.19em] text-white/40 sm:text-[10px]">{content.focus.eyebrow}</p><Link href="#focus" className="group flex items-center justify-between border-y border-white/15 py-5 text-sm font-semibold text-white/80 transition-colors hover:text-white">{content.focus.title}<ArrowRight size={16} aria-hidden="true" className="text-accent-light transition-transform group-hover:translate-x-1" /></Link></ScrollReveal>}
          </div>
        )}
      </div>
    </section>
  );
}
