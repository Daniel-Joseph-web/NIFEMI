import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    initials: "GH",
    href: "https://github.com/nifemiosadare26-glitch",
  },
  {
    label: "LinkedIn",
    initials: "in",
    href: "https://www.linkedin.com/in/oluwanifemi-osadare-70b923399",
  },
];

export default function Contact() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent sm:text-xs">
              <span className="h-px w-8 bg-accent" />
              04 / Contact
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Let&apos;s make something meaningful.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              I&apos;m happy to connect with engineers, mentors, recruiters, and
              fellow learners who are curious about technology.
            </p>
          </div>

          <div>
            <a
              href="mailto:nifemiosadare26@gmail.com"
              className="group inline-flex max-w-full items-center gap-3 break-all text-lg font-bold tracking-[-0.03em] text-white transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-xl"
            >
              <Mail size={19} aria-hidden="true" className="shrink-0 text-accent" />
              nifemiosadare26@gmail.com
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-accent" />
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map(({ label, initials, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white/75 transition-colors hover:border-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="text-[10px] font-extrabold text-accent">{initials}</span>
                  {label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <Link href="#home" className="w-fit font-extrabold text-white/75">
            NIFEMI OSADARE
          </Link>
          <p>Embedded systems · AI · connected devices</p>
        </div>
      </div>
    </footer>
  );
}
