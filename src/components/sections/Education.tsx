import { ArrowUpRight, GraduationCap } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { PortfolioContent } from "@/types/portfolio";

export default function Education({ content }: { content: PortfolioContent }) {
  return (
    <section id="education" className="education-editorial scroll-mt-20 bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">
              <span className="h-px w-8 bg-accent-strong" />{content.education.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-[-0.05em] text-ink sm:text-4xl">{content.education.title}</h2>
          </div>
          <GraduationCap size={26} aria-hidden="true" className="text-accent-strong" />
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {content.education.items.map((item, index) => (
            <ScrollReveal key={`${item.institution}-${index}`} delay={index * 0.08}>
              <article className="education-card h-full rounded-[var(--theme-radius)] border border-line bg-white/55 p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-[-0.03em] text-ink sm:text-xl">{item.institution}</h3>
                    <p className="mt-1 text-sm font-semibold text-accent-strong">{item.qualification}</p>
                  </div>
                  {item.period && <span className="rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-accent-strong">{item.period}</span>}
                </div>
                {item.location && <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted"><ArrowUpRight size={13} aria-hidden="true" />{item.location}</p>}
                {item.description && <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{item.description}</p>}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
