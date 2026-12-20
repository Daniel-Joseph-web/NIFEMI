import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-editorial relative isolate scroll-mt-20 overflow-hidden text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 border-b border-ink/10 py-4 text-[9px] font-extrabold uppercase tracking-[0.17em] text-muted sm:py-5 sm:text-[10px] sm:tracking-[0.2em]">
          <p>Computer Engineering student</p>
          <p className="text-right">Learning &amp; building</p>
        </div>

        <div className="relative grid items-center gap-1 py-8 sm:gap-4 sm:py-10 lg:min-h-[min(780px,calc(100svh-124px))] lg:grid-cols-[0.88fr_1.12fr] lg:gap-0 lg:py-4">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[1%] z-0 hidden -translate-x-1/2 whitespace-nowrap font-serif text-[clamp(8rem,15vw,13rem)] font-normal leading-[0.85] tracking-[-0.09em] text-ink/[0.09] lg:block"
          >
            PORTFOLIO
          </p>

          <div className="relative z-10 order-1 max-w-[550px] py-5 sm:py-8 lg:order-none lg:py-24 lg:pr-3">
            <p className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-strong sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
              Embedded systems &amp; AI
            </p>

            <h1 className="mt-5 max-w-[560px] text-balance font-serif text-[clamp(3.3rem,6.1vw,5.8rem)] font-normal leading-[0.98] tracking-[-0.065em] text-ink sm:mt-6">
              Software meets the real world.
            </h1>

            <p className="mt-5 max-w-[470px] text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
              I&apos;m Nifemi, a Computer Engineering student exploring embedded
              systems, intelligent machines, and connected devices.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                href="#projects"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#f7a487] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong"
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
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-ink/70 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong"
              >
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-8 text-[9px] font-bold uppercase tracking-[0.17em] text-muted sm:mt-10 sm:text-[10px]">
              Computer Engineering · Obafemi Awolowo University
            </p>
          </div>

          <div className="relative z-10 order-2 mx-auto w-full max-w-[600px] lg:order-none lg:ml-auto lg:mr-0 lg:self-end">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[13%] aspect-square w-[75%] -translate-x-1/2 rounded-full bg-[#ed8564]/[0.16]"
            />
            <div
              aria-hidden="true"
              className="absolute left-[8%] top-[25%] h-3 w-3 rounded-full border border-accent-strong/45"
            />
            <div
              aria-hidden="true"
              className="absolute right-[9%] top-[34%] h-2 w-2 rounded-full bg-accent-strong/70"
            />
            <div className="relative aspect-[0.82] w-full">
              <Image
                src="/images/about.png"
                alt="Portrait of Nifemi Osadare"
                fill
                priority
                sizes="(max-width: 1023px) 90vw, 46vw"
                className="object-contain object-bottom"
              />
              <div className="absolute bottom-[4%] right-0 rounded-full border border-ink/10 bg-paper/90 px-4 py-2.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink/75 backdrop-blur-sm sm:right-[3%] sm:text-[10px]">
                OAU · Computer Engineering
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
