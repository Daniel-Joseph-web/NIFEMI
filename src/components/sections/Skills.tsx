import {
  Activity,
  BrainCircuit,
  CircuitBoard,
  Code,
  FileText,
  GitBranch,
} from "lucide-react";

const groups = [
  {
    number: "01",
    title: "Programming & development",
    description: "Learning to turn ideas into clear, dependable code.",
    icon: Code,
    skills: ["C / C++", "Python", "Programming fundamentals", "Problem-solving"],
  },
  {
    number: "02",
    title: "Electronics & embedded systems",
    description: "Exploring the components and logic inside connected devices.",
    icon: CircuitBoard,
    skills: [
      "Electronic components",
      "Digital electronics",
      "Microcontrollers",
      "Sensors & actuators",
    ],
  },
  {
    number: "03",
    title: "Intelligent technologies",
    description: "Building a foundation in systems that can sense and respond.",
    icon: BrainCircuit,
    skills: ["AI fundamentals", "Internet of Things", "Robotics", "Automation"],
  },
  {
    number: "04",
    title: "Tools & practice",
    description: "Developing the habits that help ideas move forward.",
    icon: GitBranch,
    skills: ["Git & GitHub", "Arduino IDE", "Technical documentation", "Research & testing"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-accent-strong">
              <span className="h-px w-8 bg-accent-strong" />
              03 / Toolkit
            </p>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.055em] text-ink sm:text-5xl">
              Skills in progress.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-muted">
            A snapshot of the areas I&apos;m studying and practicing—not a set of
            proficiency scores. Curiosity is part of the toolkit, too.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {groups.map(({ number, title, description, icon: Icon, skills }) => (
            <article
              key={number}
              className="group rounded-[1.75rem] border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-[#b7dfe8] hover:bg-white hover:shadow-[0_22px_55px_rgba(16,35,55,0.08)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#bfe9f0] bg-white text-accent-strong shadow-sm transition-colors group-hover:bg-[#e4f8fb]">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <span className="pt-1 text-xs font-bold tabular-nums tracking-[0.12em] text-[#8da0b1]">
                  {number}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-extrabold tracking-[-0.04em] text-ink sm:text-2xl">
                {title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                {description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} topics`}>
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink sm:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#bfe9f0] bg-[#f0fbfd] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-start gap-3">
            <Activity size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-strong" />
            <p className="max-w-2xl text-sm leading-6 text-ink">
              My focus is on fundamentals: understand the system, test ideas in
              small steps, and keep learning from the result.
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-accent-strong">
            <FileText size={16} aria-hidden="true" />
            Always learning
          </div>
        </div>
      </div>
    </section>
  );
}
