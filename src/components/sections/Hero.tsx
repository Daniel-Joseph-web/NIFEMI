import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-grid relative isolate scroll-mt-20 overflow-hidden text-white"
    >
      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-[1280px] items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-4 lg:px-12 lg:py-8">
        <div className="relative z-20 max-w-[600px]">
          <p className="inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Aspiring Embedded Systems &amp; AI Engineer
          </p>

          <h1 className="mt-7 max-w-[630px] text-balance text-[clamp(3rem,6.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.07em]">
            Software meets{" "}
            <span className="text-accent">the real world.</span>
          </h1>

          <p className="mt-6 max-w-[490px] text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            I&apos;m Nifemi, a Computer Engineering student exploring embedded
            systems, intelligent machines, and connected devices.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#f7a487] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Explore my work
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/40">
            Computer Engineering · Obafemi Awolowo University
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[12%] aspect-square w-[78%] -translate-x-1/2 rounded-full bg-[#c96c50] sm:top-[10%]"
          />
          <div
            aria-hidden="true"
            className="absolute left-[7%] top-[20%] h-5 w-5 rounded-full border border-accent/50"
          />
          <div
            aria-hidden="true"
            className="absolute right-[8%] top-[28%] h-2 w-2 rounded-full bg-accent"
          />
          <div className="relative aspect-[0.82] w-full">
            <Image
              src="/images/about.png"
              alt="Portrait of Nifemi Osadare"
              fill
              priority
              sizes="(max-width: 1023px) 85vw, 44vw"
              className="object-contain object-bottom"
            />
            <div className="absolute bottom-[4%] right-0 rounded-full border border-white/15 bg-[#191817]/85 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 backdrop-blur-sm sm:right-[4%]">
              OAU · Computer Engineering
            </div>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-0.12em] left-1/2 z-0 hidden -translate-x-1/2 whitespace-nowrap text-[clamp(5rem,13vw,10rem)] font-extrabold leading-none tracking-[-0.09em] text-white/[0.055] lg:block"
      >
        NIFEMI OSADARE
      </p>
    </section>
  );
}
