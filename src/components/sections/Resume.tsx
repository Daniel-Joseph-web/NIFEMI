import { ArrowDownToLine, FileText } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { safeHref } from "@/lib/portfolio-utils";
import type { PortfolioContent } from "@/types/portfolio";

export default function Resume({ content }: { content: PortfolioContent }) {
  const { resume } = content;
  return (
    <section id="resume" className="resume-editorial scroll-mt-20 bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="resume-panel flex flex-col gap-7 rounded-[var(--theme-radius)] bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent-light"><FileText size={22} aria-hidden="true" /></span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-light">{resume.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em]">{resume.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">{resume.description}</p>
            </div>
          </div>
          {resume.fileUrl && (
            <a href={safeHref(resume.fileUrl)} download className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light">
              <ArrowDownToLine size={16} aria-hidden="true" />{resume.buttonLabel}
            </a>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
