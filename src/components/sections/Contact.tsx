"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowUpRight, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/* Brand logos come from the Devicon CDN. To avoid the network request,
   download the SVGs into /public/images/icons and change DEVICON below. */
const DEVICON = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

type ContactLink = {
  label: string;
  value: string;
  href: string;
  external: boolean;
  logo?: string; // devicon name
  icon?: LucideIcon; // fallback when there is no brand logo
};

const links: ContactLink[] = [
  {
    label: "Email",
    value: "nifemiosadare26@gmail.com",
    href: "mailto:nifemiosadare26@gmail.com",
    external: false,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/oluwanifemi-osadare",
    href: "https://www.linkedin.com/in/oluwanifemi-osadare-70b923399",
    external: true,
    logo: "linkedin",
  },
  {
    label: "GitHub",
    value: "github.com/nifemiosadare26-glitch",
    href: "https://github.com/nifemiosadare26-glitch",
    external: true,
    logo: "github",
  },
];

/* ---------- claymorphism logo chip ---------- */
function ClayChip({ link }: { link: ContactLink }) {
  const { logo, icon: Icon } = link;
  return (
    <div
      className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[20px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:scale-110"
      style={{
        background:
          "linear-gradient(145deg, #f6faff 0%, #d3e3ff 55%, #aac7ff 100%)",
        boxShadow: `
          8px 10px 18px rgba(0, 0, 0, 0.55),
          -3px -3px 10px rgba(80, 160, 255, 0.25),
          inset 4px 4px 8px rgba(255, 255, 255, 0.95),
          inset -5px -6px 10px rgba(40, 90, 200, 0.35)
        `,
      }}
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={DEVICON(logo)}
          alt=""
          loading="lazy"
          className="h-[32px] w-[32px]"
        />
      ) : Icon ? (
        <Icon size={28} strokeWidth={2} className="text-[#0a3796]" />
      ) : null}
    </div>
  );
}

/* ---------- one open contact row (no card) ---------- */
function ContactRow({
  link,
  index,
  reduce,
}: {
  link: ContactLink;
  index: number;
  reduce: boolean;
}) {
  return (
    <motion.a
      href={link.href}
      {...(link.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-label={`${link.label}: ${link.value}`}
      initial={reduce ? false : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease, delay: index * 0.12 }}
      className="group relative flex items-center gap-5 py-6 outline-none"
    >
      {/* rule above each row */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/70 via-blue-500/30 to-transparent"
      />
      {/* hover sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-cyan-400/0 via-cyan-400/[0.07] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <ClayChip link={link} />

      <div className="min-w-0 flex-1">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
          {link.label}
        </div>
        <div className="mt-1 break-all text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-cyan-200 sm:text-lg">
          {link.value}
        </div>
      </div>

      <ArrowUpRight
        size={26}
        strokeWidth={2}
        className="shrink-0 text-cyan-300/70 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]"
      />
    </motion.a>
  );
}

export default function Contact() {
  const reduce = useReducedMotion() ?? false;
  const initial = reduce ? false : "hidden";

  return (
    <section
      id="contact"
      className={`${jakarta.className} relative isolate w-full overflow-hidden py-24 text-white sm:py-32`}
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #01040f 40%, #010a1f 80%, #020817 100%)",
      }}
    >
      {/* neon glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 35% 35% at 85% 30%, rgba(0,217,245,0.16), transparent 70%),
            radial-gradient(ellipse 35% 30% at 8% 75%, rgba(0,100,255,0.18), transparent 70%)
          `,
        }}
      />

      {/* moving cyber grid (floor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
        }}
      >
        <motion.div
          className="absolute -inset-x-1/2 inset-y-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,245,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,245,0.55) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "perspective(500px) rotateX(62deg)",
            transformOrigin: "bottom",
            opacity: 0.22,
          }}
          animate={reduce ? undefined : { backgroundPositionY: ["0px", "64px"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* CRT scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[4.7%]">
        <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          {/* left: message */}
          <motion.div
            variants={container}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
              <span className="text-sm font-semibold uppercase tracking-[0.45em] text-white sm:text-base">
                Contact
              </span>
              <span className="h-px w-28 bg-gradient-to-r from-cyan-400 to-transparent" />
              <span className="hidden font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/80 sm:inline">
                {"> contact.connect()"}
                <motion.span
                  className="ml-1 inline-block h-3 w-1.5 bg-cyan-300 align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[clamp(2rem,3.8vw,3.6rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
            >
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Connect
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-lg font-semibold text-slate-100 sm:text-xl"
            >
              Good ideas grow through collaboration.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[620px] text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              I&apos;m always interested in connecting with people who are
              curious about technology, passionate about engineering, and
              excited about exploring new possibilities.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-[620px] text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Whether you&apos;re an engineer, fellow learner, potential mentor,
              recruiter, or someone with an interesting idea, I&apos;d be happy
              to connect.
            </motion.p>

            <motion.div variants={fadeUp} className="relative mt-8 pl-6">
              <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-300 via-blue-500 to-indigo-500 shadow-[0_0_18px_rgba(0,217,245,0.8)]" />
              <p className="max-w-[620px] text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
                Let&apos;s share ideas, learn from one another, and explore what
                we can create together.
              </p>
            </motion.div>
          </motion.div>

          {/* right: links */}
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease }}
              className="mb-2 flex items-center justify-between"
            >
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                Get in{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  touch.
                </span>
              </h3>
              <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-300">
                <span className="relative flex h-2 w-2">
                  {!reduce && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]" />
                </span>
                Open
              </span>
            </motion.div>

            <div>
              {links.map((link, i) => (
                <ContactRow
                  key={link.label}
                  link={link}
                  index={i}
                  reduce={reduce}
                />
              ))}
              <div className="h-px w-full bg-gradient-to-r from-cyan-400/60 via-blue-500/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}