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
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" />
              04 / Let&apos;s connect
            </p>
            <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Good engineering starts with a conversation.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              I&apos;m always happy to connect with engineers, mentors,
              recruiters, and fellow learners who are curious about technology.
            </p>
            <a
              href="mailto:nifemiosadare26@gmail.com"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-extrabold text-[#062033] transition-transform hover:-translate-y-0.5 hover:bg-[#8ce8f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Mail size={17} aria-hidden="true" />
              Send me an email
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
              Reach me directly
            </p>
            <a
              href="mailto:nifemiosadare26@gmail.com"
              className="mt-4 inline-flex items-start gap-2 break-all text-lg font-bold tracking-[-0.03em] text-white transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-xl"
            >
              nifemiosadare26@gmail.com
              <ArrowUpRight size={17} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            </a>

            <div className="my-6 h-px bg-white/10" />
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
              Find me online
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {socialLinks.map(({ label, initials, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-accent/40 hover:bg-white/[0.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.07] text-[10px] font-extrabold text-accent">
                      {initials}
                    </span>
                    {label}
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <Link href="#home" className="w-fit font-extrabold tracking-[0.12em] text-white">
            NIFEMI <span className="text-accent">/</span> OSADARE
          </Link>
          <p>Embedded systems · AI · connected devices</p>
        </div>
      </div>
    </footer>
  );
}
