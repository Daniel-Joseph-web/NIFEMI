import ScrollReveal from "@/components/motion/ScrollReveal";
import type { PortfolioContent } from "@/types/portfolio";

export default function About({ content }: { content: PortfolioContent }) {
  return (
    <section id="about" className="about-editorial scroll-mt-20 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
          <div>
            <ScrollReveal direction="left">
              <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">
                <span className="h-px w-8 bg-accent-strong" />
                {content.about.eyebrow}
              </p>
              <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.055em] text-ink sm:text-5xl">
                {content.about.title}
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal className="max-w-[710px]" direction="right" delay={0.08}>
            {content.about.paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 20)}`} className={`${index ? "mt-4" : ""} text-base leading-8 text-muted sm:text-lg sm:leading-9`}>
                {paragraph}
              </p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
