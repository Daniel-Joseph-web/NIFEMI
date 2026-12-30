import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { PortfolioContent } from "@/types/portfolio";

export default function Focus({ content }: { content: PortfolioContent }) {
  return (
    <section id="focus" className="focus-editorial scroll-mt-20 bg-accent-soft py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
          <ScrollReveal direction="left">
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs"><span className="h-px w-8 bg-accent-strong" />{content.focus.eyebrow}</p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.055em] text-ink sm:text-5xl">{content.focus.title}</h2>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.08}>
            {content.focus.description && <p className="max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">{content.focus.description}</p>}
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {content.focus.items.map((item, index) => (
                <li key={`${item}-${index}`} className="flex items-center gap-3 border-t border-ink/10 py-3 text-sm font-semibold text-ink sm:text-base">
                  <span className="focus-item-mark grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/75 text-accent-strong"><ArrowUpRight size={14} aria-hidden="true" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
