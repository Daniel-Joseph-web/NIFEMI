import type { PortfolioContent } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO: PortfolioContent = {
  profile: {
    name: "Nifemi Osadare",
    shortName: "Nifemi",
    role: "Computer Engineering student",
    status: "Learning & building",
    specialty: "Embedded systems & AI",
    headline: "Software meets the real world.",
    introduction:
      "I'm Nifemi, a Computer Engineering student exploring embedded systems, intelligent machines, and connected devices.",
    educationLine: "Computer Engineering · Obafemi Awolowo University",
    portraitUrl: "/images/about.png",
    portraitAlt: "Portrait of Nifemi Osadare",
    primaryActionLabel: "Explore my work",
    primaryActionUrl: "#projects",
    secondaryActionLabel: "Get in touch",
    secondaryActionUrl: "#contact",
  },
  about: {
    eyebrow: "02 / About",
    title: "Curious about how things work.",
    paragraphs: [
      "I'm a Computer Engineering student at Obafemi Awolowo University, drawn to the point where code meets circuits. I'm building my foundation in embedded systems and AI, with a curiosity for robotics and connected devices.",
      "I like to understand a system end to end: learn the fundamentals, experiment with a solution, and improve it based on what I discover.",
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Learning with purpose.",
    items: [
      {
        institution: "Obafemi Awolowo University",
        qualification: "Computer Engineering",
        period: "",
        location: "Ile-Ife, Nigeria",
        description: "Building a strong foundation in computing, electronics, and engineering.",
      },
    ],
  },
  focus: {
    eyebrow: "03 / Areas of focus",
    title: "What I'm learning.",
    description:
      "These are the subjects I'm exploring and practicing—not proficiency scores. I'm focused on strong fundamentals.",
    items: [
      "Embedded systems",
      "C / C++ and Python",
      "Electronics",
      "Artificial intelligence",
      "Robotics & IoT",
    ],
  },
  skills: {
    eyebrow: "Toolkit",
    title: "Learning by doing.",
    description:
      "A growing toolkit built through study, experiments, and hands-on practice.",
    groups: [
      {
        title: "Programming",
        topics: ["C / C++", "Python", "Programming fundamentals", "Problem-solving"],
      },
      {
        title: "Electronics & embedded systems",
        topics: [
          "Electronic components",
          "Digital electronics",
          "Microcontrollers",
          "Sensors & actuators",
        ],
      },
      {
        title: "Intelligent technologies",
        topics: ["AI fundamentals", "Internet of Things", "Robotics", "Automation"],
      },
      {
        title: "Tools & practice",
        topics: ["Git & GitHub", "Arduino IDE", "Technical documentation", "Research & testing"],
      },
    ],
  },
  process: {
    eyebrow: "How I learn",
    title: "Explore. Understand. Experiment. Improve.",
    description: "A simple process for taking an idea from question to prototype.",
    steps: [
      { title: "Explore", description: "Start with a useful question." },
      { title: "Understand", description: "Learn the principles underneath." },
      { title: "Experiment", description: "Try an idea in small steps." },
      { title: "Improve", description: "Use the results to refine it." },
    ],
  },
  projects: {
    eyebrow: "01 / Work in progress",
    title: "Selected work",
    description: "Projects, experiments, and things I've learned along the way.",
    emptyTitle: "Still building the first chapter.",
    emptyDescription:
      "I'm preparing clear write-ups for the things I build and learn. Until they're ready, here are a few areas I'm exploring.",
    emptyLinkLabel: "Find me on GitHub",
    emptyLinkUrl: "https://github.com/nifemiosadare26-glitch",
    items: [],
  },
  resume: {
    eyebrow: "More about my work",
    title: "Résumé",
    description: "A concise overview of my education, experience, and skills.",
    fileUrl: "",
    fileLabel: "Résumé PDF",
    buttonLabel: "Download résumé",
  },
  contact: {
    eyebrow: "04 / Contact",
    title: "Let's make something meaningful.",
    description:
      "I'm happy to connect with engineers, mentors, recruiters, and fellow learners who are curious about technology.",
    email: "nifemiosadare26@gmail.com",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/nifemiosadare26-glitch" },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/oluwanifemi-osadare-70b923399",
      },
    ],
    footerLine: "Embedded systems · AI · connected devices",
  },
  seo: {
    title: "Nifemi Osadare | Embedded Systems & AI",
    description:
      "Nifemi is a Computer Engineering student exploring embedded systems, artificial intelligence, robotics, and connected devices.",
    shareImage: "/images/about.jpeg",
  },
  theme: "steel",
  sections: [
    { id: "hero", label: "Home", visible: true, order: 0 },
    { id: "projects", label: "Work", visible: true, order: 1 },
    { id: "about", label: "About", visible: true, order: 2 },
    { id: "education", label: "Education", visible: true, order: 3 },
    { id: "focus", label: "Focus", visible: true, order: 4 },
    { id: "skills", label: "Skills", visible: true, order: 5 },
    { id: "process", label: "Process", visible: true, order: 6 },
    { id: "resume", label: "Résumé", visible: false, order: 7 },
    { id: "contact", label: "Contact", visible: true, order: 8 },
  ],
};
