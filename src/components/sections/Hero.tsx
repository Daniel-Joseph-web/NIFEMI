import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-grid relative isolate scroll-mt-20 overflow-hidden text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-16 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1280px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-5 lg:px-12 lg:py-16">
        <div className="relative z-10 max-w-[650px]">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-200 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(99,215,237,0.12)]" />
            Computer Engineering · OAU
          </div>

          <h1 className="mt-8 max-w-[720px] text-balance text-[clamp(3.25rem,7.1vw,6.25rem)] font-semibold leading-[0.99] tracking-[-0.07em]">
            Where software meets{" "}
            <span className="text-accent">hardware.</span>
          </h1>

          <p className="mt-7 max-w-[540px] text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
            I&apos;m Nifemi, an aspiring Embedded Systems &amp; AI Engineer exploring
            intelligent systems, robotics, and connected devices.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-extrabold text-[#062033] transition-transform hover:-translate-y-0.5 hover:bg-[#8ce8f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Explore my work
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#about"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              A little about me <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 sm:text-[11px]">
            <span>Embedded systems</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
            <span>Artificial intelligence</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
            <span>IoT &amp; robotics</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[720px] lg:-mr-4">
          <div
            aria-hidden="true"
            className="absolute inset-[12%] rounded-full bg-blue-500/20 blur-[75px]"
          />
          <div className="relative aspect-[1.42] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] shadow-[0_35px_100px_rgba(0,0,0,0.25)] sm:rounded-[2.5rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_48%,rgba(10,145,190,0.15),transparent_62%)]"
            />
            <Image
              src="/images/hero.png"
              alt="Nifemi surrounded by robotics and embedded electronics"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-contain p-2 sm:p-4"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#071a2b]/75 px-4 py-3 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:px-5 sm:py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  Curiosity in progress
                </p>
                <p className="mt-1 text-xs font-medium text-white/80 sm:text-sm">
                  Learning by exploring how systems work
                </p>
              </div>
              <ArrowDown size={18} aria-hidden="true" className="shrink-0 text-white/60" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-16 w-16 rounded-2xl border border-accent/30 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 hidden h-16 w-16 rounded-2xl border border-white/10 sm:block"
          />
        </div>
      </div>
    </section>
  );
}
