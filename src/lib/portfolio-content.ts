import { DEFAULT_PORTFOLIO } from "@/data/default-portfolio";
import {
  PORTFOLIO_SECTION_IDS,
  type EducationItem,
  type PortfolioContent,
  type PortfolioProject,
  type ProjectLink,
  type SectionSetting,
  type SkillGroup,
} from "@/types/portfolio";

const record = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

const text = (value: unknown, fallback: string, max = 20_000) =>
  typeof value === "string" ? value.slice(0, max) : fallback;

const bool = (value: unknown, fallback: boolean) =>
  typeof value === "boolean" ? value : fallback;

const textList = (value: unknown, fallback: string[], maxItems = 100) =>
  Array.isArray(value)
    ? value.slice(0, maxItems).map((item, index) => text(item, fallback[index] ?? "", 2_000))
    : fallback;

function linkList(value: unknown, fallback: ProjectLink[]): ProjectLink[] {
  if (!Array.isArray(value)) return fallback;
  return value.slice(0, 30).map((item, index) => {
    const source = record(item);
    const defaultLink = fallback[index] ?? { label: "Link", url: "" };
    return {
      label: text(source.label, defaultLink.label, 120),
      url: text(source.url, defaultLink.url, 2_000),
    };
  });
}

function educationList(value: unknown, fallback: EducationItem[]): EducationItem[] {
  if (!Array.isArray(value)) return fallback;
  return value.slice(0, 30).map((item, index) => {
    const source = record(item);
    const defaultItem = fallback[index] ?? {
      institution: "",
      qualification: "",
      period: "",
      location: "",
      description: "",
    };
    return {
      institution: text(source.institution, defaultItem.institution, 300),
      qualification: text(source.qualification, defaultItem.qualification, 300),
      period: text(source.period, defaultItem.period, 120),
      location: text(source.location, defaultItem.location, 200),
      description: text(source.description, defaultItem.description, 2_000),
    };
  });
}

function skillGroups(value: unknown, fallback: SkillGroup[]): SkillGroup[] {
  if (!Array.isArray(value)) return fallback;
  return value.slice(0, 30).map((item, index) => {
    const source = record(item);
    const defaultItem = fallback[index] ?? { title: "", topics: [] };
    return {
      title: text(source.title, defaultItem.title, 200),
      topics: textList(source.topics, defaultItem.topics, 60),
    };
  });
}

function projectList(value: unknown, fallback: PortfolioProject[]): PortfolioProject[] {
  if (!Array.isArray(value)) return fallback;
  return value.slice(0, 100).map((item, index) => {
    const source = record(item);
    const headings = record(source.detailHeadings);
    const defaultItem = fallback[index] ?? {
      id: `project-${index + 1}`,
      slug: `project-${index + 1}`,
      title: "",
      subtitle: "",
      category: "",
      year: "",
      summary: "",
      coverImage: "",
      coverAlt: "",
      featured: false,
      visible: true,
      role: "",
      timeline: "",
      overview: "",
      challenge: "",
      approach: "",
      outcome: "",
      detailHeadings: {
        overview: "Overview",
        challenge: "The challenge",
        approach: "Approach",
        outcome: "Outcome & learning",
        gallery: "Project gallery",
        role: "Role",
        timeline: "Timeline",
        tools: "Technologies & tools",
        links: "Project links",
      },
      technologies: [],
      gallery: [],
      links: [],
      seoTitle: "",
      seoDescription: "",
    };
    return {
      ...defaultItem,
      id: text(source.id, defaultItem.id, 120),
      slug: text(source.slug, defaultItem.slug, 120),
      title: text(source.title, defaultItem.title, 300),
      subtitle: text(source.subtitle, defaultItem.subtitle, 300),
      category: text(source.category, defaultItem.category, 200),
      year: text(source.year, defaultItem.year, 40),
      summary: text(source.summary, defaultItem.summary, 2_000),
      coverImage: text(source.coverImage, defaultItem.coverImage, 2_000),
      coverAlt: text(source.coverAlt, defaultItem.coverAlt, 500),
      featured: bool(source.featured, defaultItem.featured),
      visible: bool(source.visible, defaultItem.visible),
      role: text(source.role, defaultItem.role, 300),
      timeline: text(source.timeline, defaultItem.timeline, 200),
      overview: text(source.overview, defaultItem.overview, 20_000),
      challenge: text(source.challenge, defaultItem.challenge, 20_000),
      approach: text(source.approach, defaultItem.approach, 20_000),
      outcome: text(source.outcome, defaultItem.outcome, 20_000),
      detailHeadings: {
        overview: text(headings.overview, defaultItem.detailHeadings.overview, 120),
        challenge: text(headings.challenge, defaultItem.detailHeadings.challenge, 120),
        approach: text(headings.approach, defaultItem.detailHeadings.approach, 120),
        outcome: text(headings.outcome, defaultItem.detailHeadings.outcome, 120),
        gallery: text(headings.gallery, defaultItem.detailHeadings.gallery, 120),
        role: text(headings.role, defaultItem.detailHeadings.role, 120),
        timeline: text(headings.timeline, defaultItem.detailHeadings.timeline, 120),
        tools: text(headings.tools, defaultItem.detailHeadings.tools, 120),
        links: text(headings.links, defaultItem.detailHeadings.links, 120),
      },
      technologies: textList(source.technologies, defaultItem.technologies, 60),
      gallery: textList(source.gallery, defaultItem.gallery, 40),
      links: linkList(source.links, defaultItem.links),
      seoTitle: text(source.seoTitle, defaultItem.seoTitle, 300),
      seoDescription: text(source.seoDescription, defaultItem.seoDescription, 1_000),
    };
  });
}

function sectionList(value: unknown, fallback: SectionSetting[]): SectionSetting[] {
  const source = Array.isArray(value) ? value.map(record) : [];
  const byId = new Map(source.map((item) => [item.id, item]));

  return PORTFOLIO_SECTION_IDS.map((id) => {
    const defaultItem = fallback.find((item) => item.id === id)!;
    const item = byId.get(id);
    const orderValue = item?.order;
    return {
      id,
      label: text(item?.label, defaultItem.label, 100),
      visible: bool(item?.visible, defaultItem.visible),
      order: typeof orderValue === "number" && Number.isFinite(orderValue) ? orderValue : defaultItem.order,
    };
  }).sort((a, b) => a.order - b.order);
}

export function normalizePortfolioContent(value: unknown): PortfolioContent {
  const source = record(value);
  const profile = record(source.profile);
  const about = record(source.about);
  const education = record(source.education);
  const focus = record(source.focus);
  const skills = record(source.skills);
  const process = record(source.process);
  const projects = record(source.projects);
  const resume = record(source.resume);
  const contact = record(source.contact);
  const seo = record(source.seo);

  const educationItems = educationList(education.items, DEFAULT_PORTFOLIO.education.items);
  const steps = Array.isArray(process.steps)
    ? process.steps.slice(0, 30).map((item, index) => {
        const step = record(item);
        const fallback = DEFAULT_PORTFOLIO.process.steps[index] ?? { title: "", description: "" };
        return {
          title: text(step.title, fallback.title, 200),
          description: text(step.description, fallback.description, 2_000),
        };
      })
    : DEFAULT_PORTFOLIO.process.steps;

  return {
    profile: {
      name: text(profile.name, DEFAULT_PORTFOLIO.profile.name, 200),
      shortName: text(profile.shortName, DEFAULT_PORTFOLIO.profile.shortName, 80),
      role: text(profile.role, DEFAULT_PORTFOLIO.profile.role, 200),
      status: text(profile.status, DEFAULT_PORTFOLIO.profile.status, 200),
      specialty: text(profile.specialty, DEFAULT_PORTFOLIO.profile.specialty, 200),
      headline: text(profile.headline, DEFAULT_PORTFOLIO.profile.headline, 500),
      introduction: text(profile.introduction, DEFAULT_PORTFOLIO.profile.introduction, 4_000),
      educationLine: text(profile.educationLine, DEFAULT_PORTFOLIO.profile.educationLine, 300),
      portraitUrl: text(profile.portraitUrl, DEFAULT_PORTFOLIO.profile.portraitUrl, 2_000),
      portraitAlt: text(profile.portraitAlt, DEFAULT_PORTFOLIO.profile.portraitAlt, 500),
      primaryActionLabel: text(profile.primaryActionLabel, DEFAULT_PORTFOLIO.profile.primaryActionLabel, 120),
      primaryActionUrl: text(profile.primaryActionUrl, "#projects", 2_000),
      secondaryActionLabel: text(profile.secondaryActionLabel, DEFAULT_PORTFOLIO.profile.secondaryActionLabel, 120),
      secondaryActionUrl: text(profile.secondaryActionUrl, "#contact", 2_000),
    },
    about: {
      eyebrow: text(about.eyebrow, DEFAULT_PORTFOLIO.about.eyebrow, 120),
      title: text(about.title, DEFAULT_PORTFOLIO.about.title, 300),
      paragraphs: textList(about.paragraphs, DEFAULT_PORTFOLIO.about.paragraphs, 30),
    },
    education: {
      eyebrow: text(education.eyebrow, DEFAULT_PORTFOLIO.education.eyebrow, 120),
      title: text(education.title, DEFAULT_PORTFOLIO.education.title, 300),
      items: educationItems,
    },
    focus: {
      eyebrow: text(focus.eyebrow, DEFAULT_PORTFOLIO.focus.eyebrow, 120),
      title: text(focus.title, DEFAULT_PORTFOLIO.focus.title, 300),
      description: text(focus.description, DEFAULT_PORTFOLIO.focus.description, 4_000),
      items: textList(focus.items, DEFAULT_PORTFOLIO.focus.items, 100),
    },
    skills: {
      eyebrow: text(skills.eyebrow, DEFAULT_PORTFOLIO.skills.eyebrow, 120),
      title: text(skills.title, DEFAULT_PORTFOLIO.skills.title, 300),
      description: text(skills.description, DEFAULT_PORTFOLIO.skills.description, 4_000),
      groups: skillGroups(skills.groups, DEFAULT_PORTFOLIO.skills.groups),
    },
    process: {
      eyebrow: text(process.eyebrow, DEFAULT_PORTFOLIO.process.eyebrow, 120),
      title: text(process.title, DEFAULT_PORTFOLIO.process.title, 300),
      description: text(process.description, DEFAULT_PORTFOLIO.process.description, 4_000),
      steps,
    },
    projects: {
      eyebrow: text(projects.eyebrow, DEFAULT_PORTFOLIO.projects.eyebrow, 120),
      title: text(projects.title, DEFAULT_PORTFOLIO.projects.title, 300),
      description: text(projects.description, DEFAULT_PORTFOLIO.projects.description, 4_000),
      emptyTitle: text(projects.emptyTitle, DEFAULT_PORTFOLIO.projects.emptyTitle, 300),
      emptyDescription: text(projects.emptyDescription, DEFAULT_PORTFOLIO.projects.emptyDescription, 4_000),
      emptyLinkLabel: text(projects.emptyLinkLabel, DEFAULT_PORTFOLIO.projects.emptyLinkLabel, 120),
      emptyLinkUrl: text(projects.emptyLinkUrl, DEFAULT_PORTFOLIO.projects.emptyLinkUrl, 2_000),
      items: projectList(projects.items, DEFAULT_PORTFOLIO.projects.items),
    },
    resume: {
      eyebrow: text(resume.eyebrow, DEFAULT_PORTFOLIO.resume.eyebrow, 120),
      title: text(resume.title, DEFAULT_PORTFOLIO.resume.title, 300),
      description: text(resume.description, DEFAULT_PORTFOLIO.resume.description, 4_000),
      fileUrl: text(resume.fileUrl, DEFAULT_PORTFOLIO.resume.fileUrl, 2_000),
      fileLabel: text(resume.fileLabel, DEFAULT_PORTFOLIO.resume.fileLabel, 200),
      buttonLabel: text(resume.buttonLabel, DEFAULT_PORTFOLIO.resume.buttonLabel, 120),
    },
    contact: {
      eyebrow: text(contact.eyebrow, DEFAULT_PORTFOLIO.contact.eyebrow, 120),
      title: text(contact.title, DEFAULT_PORTFOLIO.contact.title, 300),
      description: text(contact.description, DEFAULT_PORTFOLIO.contact.description, 4_000),
      email: text(contact.email, DEFAULT_PORTFOLIO.contact.email, 320),
      socialLinks: linkList(contact.socialLinks, DEFAULT_PORTFOLIO.contact.socialLinks),
      footerLine: text(contact.footerLine, DEFAULT_PORTFOLIO.contact.footerLine, 500),
    },
    seo: {
      title: text(seo.title, DEFAULT_PORTFOLIO.seo.title, 300),
      description: text(seo.description, DEFAULT_PORTFOLIO.seo.description, 1_000),
      shareImage: text(seo.shareImage, DEFAULT_PORTFOLIO.seo.shareImage, 2_000),
    },
    theme: source.theme === "canopy" || source.theme === "atelier" || source.theme === "midnight" ? source.theme : "steel",
    sections: sectionList(source.sections, DEFAULT_PORTFOLIO.sections),
  };
}

export function validatePortfolioContent(value: unknown): PortfolioContent {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Portfolio content must be an object.");
  }
  const normalized = normalizePortfolioContent(value);
  const slugs = normalized.projects.items.map((project) => project.slug.trim().toLowerCase());
  if (slugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
    throw new Error("Project slugs must use lowercase letters, numbers, and single hyphens.");
  }
  if (new Set(slugs).size !== slugs.length) throw new Error("Project slugs must be unique.");
  if (normalized.projects.items.some((project) => project.visible && (!project.title.trim() || !project.summary.trim() || !project.overview.trim()))) {
    throw new Error("Visible projects need a title, card summary, and detail-page overview.");
  }
  if (normalized.contact.email && !normalized.contact.email.includes("@")) throw new Error("Enter a valid contact email address.");
  return normalized;
}
