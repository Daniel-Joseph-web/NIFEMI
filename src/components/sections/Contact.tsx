import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { safeHref } from "@/lib/portfolio-utils";
import type { PortfolioContent } from "@/types/portfolio";

export default function Contact({ content }: { content: PortfolioContent }) {
  const emailHref = content.contact.email ? `mailto:${content.contact.email}` : "#contact";

  return (
    <footer id="contact" className="contact-editorial scroll-mt-20 bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <ScrollReveal className="max-w-2xl" direction="left">
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-light sm:text-xs"><span className="h-px w-8 bg-accent-light" />{content.contact.eyebrow}</p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">{content.contact.title}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">{content.contact.description}</p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08}>
            {content.contact.email && (
              <a href={emailHref} aria-label={`Email ${content.profile.name}`} className="group inline-flex max-w-full items-center gap-3 break-all text-base font-bold tracking-[-0.025em] text-white transition-colors hover:text-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light sm:text-lg">
                <Mail size={19} aria-hidden="true" className="shrink-0 text-accent-light" />
                <span>{content.contact.email}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-accent-light" />
              </a>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {content.contact.socialLinks.map(({ label, url }, index) => (
                <a key={`${label}-${index}`} href={safeHref(url)} target={url.startsWith("http") ? "_blank" : undefined} rel={url.startsWith("http") ? "noopener noreferrer" : undefined} className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/75 transition-colors hover:border-accent-light hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light">
                  {label}<ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:text-[10px]" delay={0.1}>
          <Link href="#home" className="w-fit font-extrabold text-white/75 transition-colors hover:text-accent-light">{content.profile.name}</Link>
          <p>{content.contact.footerLine}</p>
          <Link href="/dashboard" className="w-fit text-white/40 transition-colors hover:text-accent-light">Owner sign-in</Link>
        </ScrollReveal>
      </div>
    </footer>
  );
}
