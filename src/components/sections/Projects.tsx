import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const interests = ["Embedded systems", "AI", "Connected devices"];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">
              <span className="h-px w-8 bg-accent-strong" />
              02 / Work
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.055em] text-ink sm:text-5xl">
              Still building the first chapter.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            I&apos;m preparing clear write-ups for the things I build and learn.
            Until they&apos;re ready, you can find me on GitHub.
          </p>
        </div>

        <div className="mt-10 grid gap-8 rounded-[1.75rem] bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:p-12">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Project notes in progress
            </p>
            <h3 className="mt-5 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
              The work is taking shape.
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              I&apos;m learning by exploring embedded systems, intelligent
              technologies, and how devices interact with the world around them.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold text-white/50">
              {interests.map((interest, index) => (
                <li key={interest} className="inline-flex items-center gap-3">
                  {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />}
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="https://github.com/nifemiosadare26-glitch"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center justify-between gap-8 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#f7a487] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:mb-1"
          >
            View GitHub
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <p className="mt-5 text-xs text-muted">
          Have a project idea or want to compare notes?{" "}
          <Link href="#contact" className="font-bold text-accent-strong underline decoration-accent/50 underline-offset-4 hover:decoration-accent-strong">
            Let&apos;s talk
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
