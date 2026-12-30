export const PORTFOLIO_SECTION_IDS = [
  "hero",
  "projects",
  "about",
  "education",
  "focus",
  "skills",
  "process",
  "resume",
  "contact",
] as const;

export type PortfolioSectionId = (typeof PORTFOLIO_SECTION_IDS)[number];
export type ThemePresetId = "steel" | "canopy" | "atelier" | "midnight";

export interface SectionSetting {
  id: PortfolioSectionId;
  label: string;
  visible: boolean;
  order: number;
}

export interface EducationItem {
  institution: string;
  qualification: string;
  period: string;
  location: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  topics: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  featured: boolean;
  visible: boolean;
  role: string;
  timeline: string;
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  detailHeadings: {
    overview: string;
    challenge: string;
    approach: string;
    outcome: string;
    gallery: string;
    role: string;
    timeline: string;
    tools: string;
    links: string;
  };
  technologies: string[];
  gallery: string[];
  links: ProjectLink[];
  seoTitle: string;
  seoDescription: string;
}

export interface PortfolioContent {
  profile: {
    name: string;
    shortName: string;
    role: string;
    status: string;
    specialty: string;
    headline: string;
    introduction: string;
    educationLine: string;
    portraitUrl: string;
    portraitAlt: string;
    primaryActionLabel: string;
    primaryActionUrl: string;
    secondaryActionLabel: string;
    secondaryActionUrl: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: EducationItem[];
  };
  focus: {
    eyebrow: string;
    title: string;
    description: string;
    items: string[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    groups: SkillGroup[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ProcessStep[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyLinkLabel: string;
    emptyLinkUrl: string;
    items: PortfolioProject[];
  };
  resume: {
    eyebrow: string;
    title: string;
    description: string;
    fileUrl: string;
    fileLabel: string;
    buttonLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    email: string;
    socialLinks: ProjectLink[];
    footerLine: string;
  };
  seo: {
    title: string;
    description: string;
    shareImage: string;
  };
  theme: ThemePresetId;
  sections: SectionSetting[];
}
