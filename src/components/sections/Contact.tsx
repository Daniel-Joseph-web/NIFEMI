import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SocialLogo from "@/components/brand/SocialLogo";
import ScrollReveal from "@/components/motion/ScrollReveal";

const socialLinks = [
  {
    label: "GitHub",
    platform: "github" as const,
    href: "https://github.com/nifemiosadare26-glitch",
  },
  {
    label: "LinkedIn",
    platform: "linkedin" as const,
    href: "https://www.linkedin.com/in/oluwanifemi-osadare-70b923399",
  },
];

export default function Contact() {
  return (
    <footer id="contact" className="contact-editorial scroll-mt-20 bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <ScrollReveal className="max-w-2xl" direction="left">
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-light sm:text-xs">
              <span className="h-px w-8 bg-accent-light" />
              04 / Contact
            </p>
            <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Let&apos;s make something meaningful.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              I&apos;m happy to connect with engineers, mentors, recruiters, and
              fellow learners who are curious about technology.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08}>
            <a
              href="mailto:nifemiosadare26@gmail.com"
              aria-label="Email Nifemi at nifemiosadare26@gmail.com"
              className="group inline-flex max-w-full items-center gap-3 break-all text-base font-bold tracking-[-0.025em] text-white transition-colors hover:text-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light sm:text-lg"
            >
              <SocialLogo platform="gmail" />
              <span>nifemiosadare26@gmail.com</span>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-accent-light" />
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map(({ label, platform, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Nifemi's ${label} profile`}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/75 transition-colors hover:border-accent-light hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
                >
                  <SocialLogo platform={platform} />
                  {label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:text-[10px]" delay={0.1}>
          <Link
            href="#home"
            className="w-fit font-extrabold text-white/75 transition-colors hover:text-accent-light"
          >
            NIFEMI OSADARE
          </Link>
          <p>Embedded systems · AI · connected devices</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
