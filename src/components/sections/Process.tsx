import ScrollReveal from "@/components/motion/ScrollReveal";
import type { PortfolioContent } from "@/types/portfolio";

export default function Process({ content }: { content: PortfolioContent }) {
  return (
    <section id="process" className="process-editorial scroll-mt-20 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">{content.process.eyebrow}</p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-normal leading-tight tracking-[-0.05em] text-ink sm:text-4xl">{content.process.title}</h2>
          </div>
          {content.process.description && <p className="max-w-sm text-sm leading-6 text-muted">{content.process.description}</p>}
        </ScrollReveal>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.process.steps.map((step, index) => (
            <li key={`${step.title}-${index}`} className="border-t border-line pt-4">
              <ScrollReveal delay={index * 0.08} amount={0.35}>
                <span className="text-xs font-bold tabular-nums text-accent-strong">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{step.description}</p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
