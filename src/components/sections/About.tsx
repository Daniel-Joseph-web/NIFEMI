import ScrollReveal from "@/components/motion/ScrollReveal";

const focusAreas = [
  "Embedded systems",
  "C / C++ and Python",
  "Electronics",
  "Artificial intelligence",
  "Robotics & IoT",
];

const process = [
  { number: "01", title: "Explore", text: "Start with a useful question." },
  { number: "02", title: "Understand", text: "Learn the principles underneath." },
  { number: "03", title: "Experiment", text: "Try an idea in small steps." },
  { number: "04", title: "Improve", text: "Use the results to refine it." },
];

export default function About() {
  return (
    <section id="about" className="about-editorial scroll-mt-20 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
          <div>
            <ScrollReveal direction="left">
              <p className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">
                <span className="h-px w-8 bg-accent-strong" />
                02 / About
              </p>
              <h2 className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.08] tracking-[-0.055em] text-ink sm:text-5xl">
                Curious about how things work.
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal className="max-w-[710px]" direction="right" delay={0.08}>
            <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
              I&apos;m a Computer Engineering student at Obafemi Awolowo
              University, drawn to the point where code meets circuits. I&apos;m
              building my foundation in embedded systems and AI, with a curiosity
              for robotics and connected devices.
            </p>
            <p className="mt-4 text-base leading-8 text-muted sm:text-lg sm:leading-9">
              I like to understand a system end to end: learn the fundamentals,
              experiment with a solution, and improve it based on what I discover.
            </p>

            <div className="mt-8 border-y border-line py-5">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-strong">
                Education
              </p>
              <p className="mt-2 text-base font-extrabold text-ink sm:text-lg">
                Obafemi Awolowo University
              </p>
              <p className="mt-1 text-sm font-medium text-muted">Computer Engineering</p>
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-strong">
                Areas I&apos;m exploring
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
                {focusAreas.map((area, index) => (
                  <li key={area} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-strong" />}
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
          <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-accent-strong sm:text-xs">
                How I learn
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">
                Explore. Understand. Experiment. Improve.
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">
              A simple process for taking an idea from question to prototype.
            </p>
          </ScrollReveal>

          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.number} className="border-t border-line pt-4">
                <ScrollReveal delay={index * 0.08} amount={0.35}>
                  <span className="text-xs font-bold tabular-nums text-accent-strong">
                    {step.number}
                  </span>
                  <h4 className="mt-3 text-lg font-extrabold text-ink">{step.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
