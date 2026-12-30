import { BrainCircuit, CircuitBoard, Code2, GitBranch } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { PortfolioContent } from "@/types/portfolio";

const icons = [Code2, CircuitBoard, BrainCircuit, GitBranch];

export default function Skills({ content }: { content: PortfolioContent }) {
  return (
    <section id="skills" className="skills-editorial scroll-mt-20 bg-accent-soft py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal direction="left">
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs"><span className="h-px w-8 bg-accent-strong" />{content.skills.eyebrow}</p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-normal tracking-[-0.055em] text-ink sm:text-5xl">{content.skills.title}</h2>
          </ScrollReveal>
          <ScrollReveal className="max-w-lg text-sm leading-7 text-muted sm:text-base" direction="right" delay={0.08}>
            {content.skills.description}
          </ScrollReveal>
        </div>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {content.skills.groups.map((group, index) => {
            const Icon = icons[index % icons.length];
            return (
              <ScrollReveal key={`${group.title}-${index}`} className="grid gap-4 py-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-start sm:py-7" delay={index * 0.075} amount={0.3}>
                <div className="flex items-center gap-4">
                  <span className="neumorphic-light-well flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-accent-strong"><Icon size={19} aria-hidden="true" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-base font-extrabold tracking-[-0.025em] text-ink sm:text-lg">{group.title}</h3>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-x-2 gap-y-2 sm:pt-2" aria-label={`${group.title} topics`}>
                  {group.topics.map((topic, topicIndex) => (
                    <li key={`${topic}-${topicIndex}`} className="inline-flex items-center gap-2 text-sm leading-6 text-muted">
                      {topicIndex > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-strong/70" />}{topic}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
