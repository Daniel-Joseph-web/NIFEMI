import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";

const interests = ["Embedded systems", "AI & robotics", "Connected devices"];

export default function Projects() {
  return (
    <section
      id="projects"
      className="projects-editorial scroll-mt-20 bg-navy py-16 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="flex items-center gap-4 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-light sm:text-xs">
          <span>01 / Work in progress</span>
          <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
          <span className="hidden text-white/40 sm:inline">Learning notes</span>
        </ScrollReveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-20">
          <ScrollReveal direction="left">
            <h2 className="max-w-[650px] font-serif text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
              Still building the first chapter.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              I&apos;m preparing clear write-ups for the things I build and learn.
              Until they&apos;re ready, here are a few areas I&apos;m exploring.
            </p>
            <Link
              href="https://github.com/nifemiosadare26-glitch"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
            >
              Find me on GitHub
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </ScrollReveal>

          <div>
            <ScrollReveal direction="right" delay={0.08}>
              <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.19em] text-white/40 sm:text-[10px]">
                Areas I&apos;m exploring
              </p>
            </ScrollReveal>
            <ol className="divide-y divide-white/15 border-y border-white/15">
              {interests.map((interest, index) => (
                <li key={interest} className="py-4 sm:py-5">
                  <ScrollReveal
                    className="grid grid-cols-[2.5rem_1fr] items-center gap-3 sm:grid-cols-[3.5rem_1fr]"
                    direction="right"
                    delay={0.1 + index * 0.08}
                    amount={0.35}
                  >
                    <span className="font-serif text-2xl leading-none text-accent-light sm:text-3xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold tracking-[-0.015em] text-white/85 sm:text-base">
                      {interest}
                    </span>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
