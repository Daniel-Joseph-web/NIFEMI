import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check, Link2 } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import PortfolioShell from "@/components/portfolio/PortfolioShell";
import { safeHref } from "@/lib/portfolio-utils";
import type { PortfolioContent, PortfolioProject } from "@/types/portfolio";

function DetailBlock({ title, body, index }: { title: string; body: string; index: number }) {
  if (!body.trim()) return null;
  return (
    <ScrollReveal delay={index * 0.06}>
      <section className="border-t border-line py-7 sm:py-9">
        <h2 className="font-serif text-2xl font-normal tracking-[-0.045em] text-ink sm:text-3xl">{title}</h2>
        <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-7 text-muted sm:text-base sm:leading-8">{body}</p>
      </section>
    </ScrollReveal>
  );
}

function BackToWorkLink({
  href,
  children,
  className,
  livePreview,
  onBack,
}: {
  href: string;
  children: ReactNode;
  className: string;
  livePreview: boolean;
  onBack?: () => void;
}) {
  if (livePreview && onBack) {
    return <button type="button" onClick={onBack} className={className}>{children}</button>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

export default function ProjectDetail({
  content,
  project,
  preview = false,
  livePreview = false,
  onBackToPortfolio,
}: {
  content: PortfolioContent;
  project: PortfolioProject;
  preview?: boolean;
  livePreview?: boolean;
  onBackToPortfolio?: () => void;
}) {
  const homeHref = preview ? "/dashboard/preview" : "/";

  return (
    <PortfolioShell content={content} preview={preview} livePreview={livePreview} hideNavigation={livePreview} homePrefix={livePreview ? "" : homeHref}>
      <main id="main-content" className="bg-paper">
        <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:px-12">
          <ScrollReveal>
            <BackToWorkLink href={`${homeHref}#projects`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-muted transition-colors hover:text-accent-strong" livePreview={livePreview} onBack={onBackToPortfolio}><ArrowLeft size={15} aria-hidden="true" />Back to work</BackToWorkLink>
            <div className="mt-9 flex flex-wrap items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.17em] text-accent-strong">
              {project.category && <span>{project.category}</span>}
              {project.category && project.year && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-strong" />}
              {project.year && <span>{project.year}</span>}
            </div>
            <h1 className="mt-4 max-w-4xl text-balance font-serif text-4xl font-normal leading-[1.03] tracking-[-0.06em] text-ink sm:text-6xl lg:text-7xl">{project.title}</h1>
            {project.subtitle && <p className="mt-4 max-w-3xl text-lg font-semibold text-accent-strong sm:text-xl">{project.subtitle}</p>}
            {project.summary && <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{project.summary}</p>}
          </ScrollReveal>

          {project.coverImage && (
            <ScrollReveal className="relative mt-9 aspect-[1.8] overflow-hidden rounded-[var(--theme-radius)] bg-accent-soft sm:mt-12" delay={0.08}>
              <Image src={project.coverImage} alt={project.coverAlt || project.title} fill priority unoptimized sizes="(max-width: 1200px) 92vw, 1050px" className="object-cover" />
            </ScrollReveal>
          )}

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            <div className="min-w-0">
              <DetailBlock title={project.detailHeadings.overview} body={project.overview} index={0} />
              <DetailBlock title={project.detailHeadings.challenge} body={project.challenge} index={1} />
              <DetailBlock title={project.detailHeadings.approach} body={project.approach} index={2} />
              <DetailBlock title={project.detailHeadings.outcome} body={project.outcome} index={3} />
              {project.gallery.length > 0 && (
                <section className="border-t border-line py-7 sm:py-9">
                  <ScrollReveal><h2 className="font-serif text-2xl font-normal tracking-[-0.045em] text-ink sm:text-3xl">{project.detailHeadings.gallery}</h2></ScrollReveal>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.gallery.map((image, index) => (
                      <ScrollReveal key={`${image}-${index}`} delay={index * 0.06}>
                        <div className="relative aspect-[1.35] overflow-hidden rounded-[var(--theme-radius)] bg-accent-soft">
                          <Image src={image} alt={`${project.title} image ${index + 1}`} fill unoptimized sizes="(max-width: 640px) 90vw, 40vw" className="object-cover" />
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="h-fit space-y-7 lg:sticky lg:top-28">
              {(project.role || project.timeline) && (
                <div className="project-detail-meta rounded-[var(--theme-radius)] border border-line bg-white/60 p-5">
                  {project.role && <div><p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-muted">{project.detailHeadings.role}</p><p className="mt-2 text-sm font-bold text-ink">{project.role}</p></div>}
                  {project.timeline && <div className={`${project.role ? "mt-5 border-t border-line pt-5" : ""}`}><p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-muted">{project.detailHeadings.timeline}</p><p className="mt-2 text-sm font-bold text-ink">{project.timeline}</p></div>}
                </div>
              )}
              {project.technologies.length > 0 && (
                <div>
                  <h2 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">{project.detailHeadings.tools}</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology, index) => <li key={`${technology}-${index}`} className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-strong"><Check size={12} aria-hidden="true" />{technology}</li>)}
                  </ul>
                </div>
              )}
              {project.links.length > 0 && (
                <div>
                  <h2 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">{project.detailHeadings.links}</h2>
                  <ul className="mt-3 grid gap-2">
                    {project.links.map((link, index) => (
                      <li key={`${link.label}-${index}`}>
                        <a href={safeHref(link.url)} target={link.url.startsWith("http") ? "_blank" : undefined} rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined} className="project-detail-link group flex items-center justify-between gap-3 rounded-xl border border-line bg-white/55 px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-accent-strong/40 hover:text-accent-strong">
                          <span className="inline-flex items-center gap-2"><Link2 size={15} aria-hidden="true" />{link.label}</span><ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <ScrollReveal className="mt-12 border-t border-line pt-7 sm:mt-16">
            <BackToWorkLink href={`${homeHref}#projects`} className="group inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-accent-hover" livePreview={livePreview} onBack={onBackToPortfolio}><ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />Back to all work</BackToWorkLink>
          </ScrollReveal>
        </div>
      </main>
    </PortfolioShell>
  );
}
