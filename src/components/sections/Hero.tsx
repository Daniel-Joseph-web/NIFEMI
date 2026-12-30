import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  AnimatedHeroGlow,
  AnimatedHeroTitle,
  AnimatedHeroWatermark,
} from "@/components/motion/HeroMotion";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { safeHref } from "@/lib/portfolio-utils";
import type { PortfolioContent } from "@/types/portfolio";

export default function Hero({ content }: { content: PortfolioContent }) {
  const { profile } = content;

  return (
    <section id="home" className="hero-editorial relative isolate scroll-mt-20 overflow-hidden text-ink">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="hero-meta-bar flex items-center justify-between gap-4 border-b border-ink/10 py-4 text-[9px] font-extrabold uppercase tracking-[0.17em] text-muted sm:py-5 sm:text-[10px] sm:tracking-[0.2em]">
          <p>{profile.role}</p>
          <p className="hero-meta-status inline-flex items-center gap-2.5 text-right">
            <span aria-hidden="true" className="hero-status-dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
            {profile.status}
          </p>
        </div>

        <div className="relative grid items-center gap-1 py-8 sm:gap-4 sm:py-10 lg:min-h-[min(780px,calc(100svh-124px))] lg:grid-cols-[0.88fr_1.12fr] lg:gap-0 lg:py-4">
          <AnimatedHeroWatermark label={profile.shortName || profile.name} />

          <ScrollReveal
            className="relative z-10 order-1 max-w-[550px] py-5 sm:py-8 lg:order-none lg:py-24 lg:pr-3"
            direction="left"
          >
            <p className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.19em] text-accent-strong sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
              {profile.specialty}
            </p>

            <AnimatedHeroTitle title={profile.headline} />

            <p className="mt-5 max-w-[470px] text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
              {profile.introduction}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <a
                href={safeHref(profile.primaryActionUrl, "#projects")}
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong"
              >
                {profile.primaryActionLabel}
                <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={safeHref(profile.secondaryActionUrl, "#contact")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-ink/70 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong"
              >
                {profile.secondaryActionLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            {profile.educationLine && (
              <p className="mt-8 text-[9px] font-bold uppercase tracking-[0.17em] text-muted sm:mt-10 sm:text-[10px]">
                {profile.educationLine}
              </p>
            )}
          </ScrollReveal>

          <ScrollReveal
            className="relative z-10 order-2 mx-auto w-full max-w-[600px] lg:order-none lg:ml-auto lg:mr-0 lg:self-end"
            direction="right"
            delay={0.12}
          >
            <div className="absolute left-1/2 top-[13%] aspect-square w-[75%] -translate-x-1/2">
              <AnimatedHeroGlow />
            </div>
            <div aria-hidden="true" className="absolute left-[8%] top-[25%] h-3 w-3 rounded-full border border-accent-strong/45" />
            <div aria-hidden="true" className="absolute right-[9%] top-[34%] h-2 w-2 rounded-full bg-accent-strong/70" />
            <div className="relative aspect-[0.82] w-full">
              {profile.portraitUrl ? (
                <Image
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1023px) 90vw, 46vw"
                  className="object-contain object-bottom"
                />
              ) : (
                <div className="absolute inset-8 rounded-[48%] bg-accent-soft" aria-hidden="true" />
              )}
              <div className="absolute bottom-[4%] right-0 rounded-full border border-ink/10 bg-paper/90 px-4 py-2.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink/75 backdrop-blur-sm sm:right-[3%] sm:text-[10px]">
                {profile.shortName || profile.name}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
