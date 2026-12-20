import Image from "next/image";
import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  RefreshCw,
  Search,
} from "lucide-react";

const focusAreas = [
  "Embedded systems",
  "Microcontrollers",
  "Artificial intelligence",
  "Robotics",
  "Internet of Things",
];

const process = [
  {
    number: "01",
    title: "Explore",
    text: "Get curious about the problem and research what is already known.",
    icon: Search,
  },
  {
    number: "02",
    title: "Understand",
    text: "Learn the principles, components, and constraints behind it.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Experiment",
    text: "Try small ideas, test assumptions, and build a first prototype.",
    icon: FlaskConical,
  },
  {
    number: "04",
    title: "Improve",
    text: "Reflect on the results and make the next version more thoughtful.",
    icon: RefreshCw,
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="absolute -left-5 top-12 h-24 w-24 rounded-full bg-cyan-100" />
            <div className="absolute -right-4 bottom-10 h-32 w-32 rounded-full bg-blue-100/80" />
            <div className="relative aspect-[0.82] overflow-hidden rounded-[2rem] border border-line bg-[#eaf2f8] shadow-[0_28px_70px_rgba(16,35,55,0.12)] sm:rounded-[2.5rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.9),transparent_58%)]"
              />
              <Image
                src="/images/about.png"
                alt="Portrait of Nifemi Osadare"
                fill
                sizes="(max-width: 1023px) 82vw, 36vw"
                className="object-contain object-bottom px-3 pt-5"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:bottom-5 sm:left-5 sm:right-5 sm:px-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-strong">
                  A little about me
                </p>
                <p className="mt-1 text-sm font-extrabold text-ink">
                  Curious by nature. Engineer in the making.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-[700px]">
            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent-strong">
              <span className="h-px w-8 bg-accent-strong" />
              01 / About
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-ink sm:text-5xl lg:text-[3.6rem]">
              I like making the invisible parts of technology make sense.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted sm:text-lg sm:leading-9">
              I&apos;m a Computer Engineering student at Obafemi Awolowo
              University, drawn to the point where code meets circuits. I&apos;m
              building a foundation in embedded systems and AI, with a particular
              curiosity for robotics and connected devices.
            </p>
            <p className="mt-4 text-base leading-8 text-muted sm:text-lg sm:leading-9">
              I enjoy understanding how a system works end to end: asking a good
              question, learning the underlying principles, and improving an idea
              through hands-on experiments.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_1.1fr]">
              <div className="rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center gap-3 text-accent-strong">
                  <GraduationCap size={20} aria-hidden="true" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.17em]">
                    Education
                  </span>
                </div>
                <p className="mt-3 text-sm font-extrabold leading-snug text-ink">
                  Obafemi Awolowo University
                </p>
                <p className="mt-1 text-sm font-medium text-muted">
                  Computer Engineering
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-accent-strong">
                  Currently exploring
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-line pt-12 sm:mt-28 sm:pt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent-strong">
                How I approach a problem
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">
                Learn it. Try it. Make it better.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A simple process keeps me grounded while I explore unfamiliar
              ideas and technologies.
            </p>
          </div>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(({ number, title, text, icon: Icon }) => (
              <li
                key={number}
                className="group rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#a9dce7] hover:shadow-[0_18px_40px_rgba(16,35,55,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tabular-nums text-accent-strong">
                    {number}
                  </span>
                  <Icon
                    size={19}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-accent-strong"
                  />
                </div>
                <h4 className="mt-7 text-lg font-extrabold tracking-[-0.03em] text-ink">
                  {title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
