import Link from "next/link";
import { ArrowUpRight, CircuitBoard, Cpu, Radio, Sparkles } from "lucide-react";

const focus = ["Embedded systems", "AI fundamentals", "Connected devices"];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-[#eaf0f5] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent-strong">
              <span className="h-px w-8 bg-accent-strong" />
              02 / Workbench
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.055em] text-ink sm:text-5xl">
              Ideas become systems.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted">
            I&apos;m documenting my experiments and builds as I learn. Here&apos;s
            where the next case studies will take shape.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-[2rem] bg-navy text-white shadow-[0_30px_80px_rgba(16,35,55,0.16)] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative z-10 flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Project notes in progress
            </span>
            <h3 className="mt-7 max-w-xl text-balance text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
              Good work deserves good documentation.
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              I&apos;m preparing project write-ups that show the problem,
              experiments, and lessons behind each build. Until then, you can
              explore my public GitHub profile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/nifemiosadare26-glitch"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-[#062033] transition-colors hover:bg-[#8ce8f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Explore GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-t border-white/10 bg-[#0a2438] p-6 sm:min-h-[390px] sm:p-10 lg:border-l lg:border-t-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(99,215,237,0.24)_1px,transparent_1px),linear-gradient(90deg,rgba(99,215,237,0.24)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_78%)]"
            />
            <div
              aria-hidden="true"
              className="absolute right-[-5rem] top-[-5rem] h-64 w-64 rounded-full bg-cyan-400/10 blur-[70px]"
            />

            <div className="relative w-full max-w-[420px] rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <CircuitBoard size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      A systems mindset
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">From signal to solution</p>
                  </div>
                </div>
                <Sparkles size={18} aria-hidden="true" className="text-accent/70" />
              </div>

              <div className="mt-6 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#0b2e43] px-2 py-4 text-center sm:px-3">
                  <Radio size={20} aria-hidden="true" className="mx-auto text-accent" />
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300 sm:text-[10px]">
                    Sense
                  </p>
                </div>
                <span className="h-px w-3 bg-accent/50 sm:w-5" />
                <div className="rounded-2xl border border-accent/30 bg-accent/10 px-2 py-4 text-center sm:px-3">
                  <Cpu size={20} aria-hidden="true" className="mx-auto text-accent" />
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-white sm:text-[10px]">
                    Process
                  </p>
                </div>
                <span className="h-px w-3 bg-accent/50 sm:w-5" />
                <div className="rounded-2xl border border-white/10 bg-[#0b2e43] px-2 py-4 text-center sm:px-3">
                  <ArrowUpRight size={20} aria-hidden="true" className="mx-auto text-accent" />
                  <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300 sm:text-[10px]">
                    Respond
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
