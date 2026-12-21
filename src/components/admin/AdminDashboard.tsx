"use client";

import { useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Code2,
  Eye,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Mail,
  Palette,
  Plus,
  Save,
  Search,
  Send,
  Settings2,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { signOut as firebaseSignOut } from "@firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/client";
import {
  Field,
  LinkListEditor,
  MediaField,
  TextArea,
  TextInput,
  TextListEditor,
} from "@/components/admin/EditorFields";
import type {
  EducationItem,
  PortfolioContent,
  PortfolioProject,
  PortfolioSectionId,
  ProcessStep,
  SectionSetting,
  SkillGroup,
  ThemePresetId,
} from "@/types/portfolio";

type PanelId = "overview" | "profile" | "about" | "education" | "focus" | "skills" | "process" | "projects" | "resume" | "contact" | "sections" | "appearance" | "seo";

const navGroups: { label: string; items: { id: PanelId; label: string; icon: LucideIcon }[] }[] = [
  { label: "Studio", items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }] },
  {
    label: "Your content",
    items: [
      { id: "profile", label: "Home & profile", icon: UserRound },
      { id: "about", label: "About", icon: BookOpen },
      { id: "education", label: "Education", icon: GraduationCap },
      { id: "focus", label: "Focus areas", icon: Sparkles },
      { id: "skills", label: "Skills", icon: Code2 },
      { id: "process", label: "Process", icon: ListOrdered },
      { id: "projects", label: "Projects", icon: FolderKanban },
      { id: "resume", label: "Résumé & media", icon: FileText },
      { id: "contact", label: "Contact & links", icon: Mail },
    ],
  },
  {
    label: "Presentation",
    items: [
      { id: "sections", label: "Sections & order", icon: ListOrdered },
      { id: "appearance", label: "Theme presets", icon: Palette },
      { id: "seo", label: "SEO & sharing", icon: Search },
    ],
  },
];

const panelNames: Record<PanelId, string> = {
  overview: "Overview",
  profile: "Home & profile",
  about: "About",
  education: "Education",
  focus: "Focus areas",
  skills: "Skills",
  process: "Process",
  projects: "Projects",
  resume: "Résumé & media",
  contact: "Contact & links",
  sections: "Sections & order",
  appearance: "Theme presets",
  seo: "SEO & sharing",
};

const themeOptions: { id: ThemePresetId; name: string; description: string; colors: [string, string, string]; style: string }[] = [
  { id: "steel", name: "Steel editorial", description: "The current soft blue palette, serif statements, and airy editorial spacing.", colors: ["#4f6f86", "#e7eef2", "#f7f3ef"], style: "Editorial · soft geometry" },
  { id: "canopy", name: "Canopy", description: "A grounded botanical direction with rounded surfaces and a calmer, organic rhythm.", colors: ["#536f5d", "#e8eee6", "#f4f3ea"], style: "Botanical · rounded cards" },
  { id: "atelier", name: "Atelier", description: "A gallery-like monochrome layout with crisp frames, tighter spacing, and a clean sans display.", colors: ["#343735", "#e8e9e7", "#f7f7f5"], style: "Gallery · fine lines" },
];

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#e5e2de] bg-white p-5 shadow-[0_2px_10px_rgba(31,30,28,0.025)] sm:p-6 ${className}`}>{children}</section>;
}

function PanelIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mb-6">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#526d80]">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#242321] sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#77736d]">{description}</p>
    </div>
  );
}

function Toggle({ label, checked, onChange, description }: { label: string; checked: boolean; onChange: (checked: boolean) => void; description?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e6e3df] bg-[#faf9f7] p-3.5">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#4f6f86]" />
      <span><span className="block text-xs font-bold text-[#302e2b]">{label}</span>{description && <span className="mt-1 block text-[11px] leading-5 text-[#85817b]">{description}</span>}</span>
    </label>
  );
}

function projectId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `project-${Date.now()}`;
}

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function newProject(index: number, usedSlugs: Set<string>): PortfolioProject {
  let number = index;
  let slug = `new-project-${number}`;
  while (usedSlugs.has(slug)) {
    number += 1;
    slug = `new-project-${number}`;
  }
  return {
    id: projectId(),
    slug,
    title: `New project ${number}`,
    subtitle: "",
    category: "",
    year: "",
    summary: "",
    coverImage: "",
    coverAlt: "",
    featured: false,
    visible: false,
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
}

export default function AdminDashboard({
  initialContent,
  updatedAt,
  publishedAt: initialPublishedAt,
  ownerEmail,
}: {
  initialContent: PortfolioContent;
  updatedAt: string | null;
  publishedAt: string | null;
  ownerEmail: string;
}) {
  const router = useRouter();
  const [content, setContent] = useState(initialContent);
  const revision = useRef(0);
  const [activePanel, setActivePanel] = useState<PanelId>("overview");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(initialContent.projects.items[0]?.id ?? null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [publishDialog, setPublishDialog] = useState(false);
  const [status, setStatus] = useState("");
  const [statusError, setStatusError] = useState(false);
  const [savedAt, setSavedAt] = useState(updatedAt);
  const [publishedAt, setPublishedAt] = useState(initialPublishedAt);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleProjects = useMemo(() => content.projects.items.filter((project) => project.visible), [content.projects.items]);
  const selectedProject = content.projects.items.find((project) => project.id === selectedProjectId) ?? null;

  function updateContent(updater: (current: PortfolioContent) => PortfolioContent) {
    revision.current += 1;
    setContent((current) => updater(current));
    setDirty(true);
    setStatus("");
  }

  const patchProfile = (patch: Partial<PortfolioContent["profile"]>) => updateContent((current) => ({ ...current, profile: { ...current.profile, ...patch } }));
  const patchAbout = (patch: Partial<PortfolioContent["about"]>) => updateContent((current) => ({ ...current, about: { ...current.about, ...patch } }));
  const patchEducation = (patch: Partial<PortfolioContent["education"]>) => updateContent((current) => ({ ...current, education: { ...current.education, ...patch } }));
  const patchFocus = (patch: Partial<PortfolioContent["focus"]>) => updateContent((current) => ({ ...current, focus: { ...current.focus, ...patch } }));
  const patchSkills = (patch: Partial<PortfolioContent["skills"]>) => updateContent((current) => ({ ...current, skills: { ...current.skills, ...patch } }));
  const patchProcess = (patch: Partial<PortfolioContent["process"]>) => updateContent((current) => ({ ...current, process: { ...current.process, ...patch } }));
  const patchProjects = (patch: Partial<PortfolioContent["projects"]>) => updateContent((current) => ({ ...current, projects: { ...current.projects, ...patch } }));
  const patchResume = (patch: Partial<PortfolioContent["resume"]>) => updateContent((current) => ({ ...current, resume: { ...current.resume, ...patch } }));
  const patchContact = (patch: Partial<PortfolioContent["contact"]>) => updateContent((current) => ({ ...current, contact: { ...current.contact, ...patch } }));
  const patchSeo = (patch: Partial<PortfolioContent["seo"]>) => updateContent((current) => ({ ...current, seo: { ...current.seo, ...patch } }));

  async function saveDraft() {
    const submittedRevision = revision.current;
    const submittedContent = content;
    setSaving(true);
    setStatus("");
    setStatusError(false);
    try {
      const response = await fetch("/api/admin/draft", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(submittedContent),
      });
      const result = await response.json() as { error?: string; savedAt?: string };
      if (!response.ok) throw new Error(result.error || "Could not save the draft.");
      const allChangesSaved = revision.current === submittedRevision;
      setDirty(!allChangesSaved);
      setSavedAt(result.savedAt ?? new Date().toISOString());
      setStatus(allChangesSaved ? "Draft saved. The public site is unchanged until you publish." : "Saved this version, but newer edits remain unsaved. Save again before preview or publish.");
      return allChangesSaved;
    } catch (error) {
      setStatusError(true);
      setStatus(error instanceof Error ? error.message : "Could not save the draft.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function openPreview() {
    const ready = dirty ? await saveDraft() : true;
    if (ready) router.push("/dashboard/preview");
  }

  async function publishDraft() {
    setPublishing(true);
    setStatus("");
    setStatusError(false);
    try {
      if (dirty && !(await saveDraft())) return;
      const submittedRevision = revision.current;
      const response = await fetch("/api/admin/publish", { method: "POST" });
      const result = await response.json() as { error?: string; publishedAt?: string };
      if (!response.ok) throw new Error(result.error || "Could not publish the draft.");
      setPublishedAt(result.publishedAt ?? new Date().toISOString());
      setPublishDialog(false);
      setStatus(revision.current === submittedRevision
        ? "Published. Your public portfolio now reflects this draft."
        : "Published the saved version. Newer edits remain unsaved; save and publish again when ready.");
      router.refresh();
    } catch (error) {
      setStatusError(true);
      setStatus(error instanceof Error ? error.message : "Could not publish the draft.");
    } finally {
      setPublishing(false);
    }
  }

  async function signOut() {
    setStatus("");
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error("The secure session could not be ended. Try again.");
      await firebaseSignOut(getFirebaseAuth());
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setStatusError(true);
      setStatus(error instanceof Error ? error.message : "Could not sign out. Try again.");
    }
  }

  function choosePanel(panel: PanelId) {
    setActivePanel(panel);
    setMobileNavOpen(false);
  }

  function addEducation() {
    const item: EducationItem = { institution: "", qualification: "", period: "", location: "", description: "" };
    patchEducation({ items: [...content.education.items, item] });
  }

  function addSkillGroup() {
    const group: SkillGroup = { title: "New skill group", topics: [] };
    patchSkills({ groups: [...content.skills.groups, group] });
  }

  function addStep() {
    const step: ProcessStep = { title: "New step", description: "" };
    patchProcess({ steps: [...content.process.steps, step] });
  }

  function addProject() {
    const item = newProject(content.projects.items.length + 1, new Set(content.projects.items.map((project) => project.slug)));
    patchProjects({ items: [...content.projects.items, item] });
    setSelectedProjectId(item.id);
  }

  function patchProject(id: string, patch: Partial<PortfolioProject>) {
    patchProjects({ items: content.projects.items.map((project) => project.id === id ? { ...project, ...patch } : project) });
  }

  function moveProject(index: number, direction: -1 | 1) {
    const destination = index + direction;
    if (destination < 0 || destination >= content.projects.items.length) return;
    const items = [...content.projects.items];
    [items[index], items[destination]] = [items[destination], items[index]];
    patchProjects({ items });
  }

  function moveSection(index: number, direction: -1 | 1) {
    const ordered = [...content.sections].sort((a, b) => a.order - b.order);
    const destination = index + direction;
    if (destination < 0 || destination >= ordered.length) return;
    [ordered[index], ordered[destination]] = [ordered[destination], ordered[index]];
    updateContent((current) => ({
      ...current,
      sections: ordered.map((section, order) => ({ ...section, order })),
    }));
  }

  function patchSection(id: PortfolioSectionId, patch: Partial<SectionSetting>) {
    updateContent((current) => ({
      ...current,
      sections: current.sections.map((section) => section.id === id ? { ...section, ...patch } : section),
    }));
  }

  function renderPanel() {
    switch (activePanel) {
      case "overview":
        return (
          <>
            <PanelIntro eyebrow="Your portfolio at a glance" title="A workspace for the whole site." description="Everything here is a draft until you choose to publish. Edit every public section, check the preview, then push the finished version live." />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Public sections", value: `${content.sections.filter((section) => section.visible).length} / ${content.sections.length}`, icon: ListOrdered },
                { label: "Projects", value: `${visibleProjects.length} visible`, icon: FolderKanban },
                { label: "Draft status", value: dirty ? "Unsaved changes" : "Saved", icon: Save },
                { label: "Live version", value: publishedAt ? "Published" : "Not published", icon: CheckCircle2 },
              ].map(({ label, value, icon: Icon }) => (
                <Card key={label} className="p-4 sm:p-5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf0f3] text-[#526d80]"><Icon size={17} aria-hidden="true" /></span><p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-[#85817b]">{label}</p><p className="mt-1 text-lg font-extrabold tracking-[-0.03em] text-[#302e2b]">{value}</p></Card>
              ))}
            </div>
            <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
              <Card>
                <div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#526d80]">Recommended next step</p><h3 className="mt-2 text-xl font-extrabold tracking-[-0.035em] text-[#302e2b]">{visibleProjects.length ? "Review your draft." : "Add your first real project."}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-[#77736d]">{visibleProjects.length ? "Check the section order and make sure each public project has its own detail story." : "Create a project card, write its detail page, then choose when it becomes visible."}</p></div><FolderKanban size={21} className="shrink-0 text-[#526d80]" aria-hidden="true" /></div>
                <div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={() => choosePanel("projects")} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#4f6f86] px-4 text-xs font-extrabold text-white hover:bg-[#3d5a70]">Open projects <ArrowRight size={14} aria-hidden="true" /></button><button type="button" onClick={() => choosePanel("sections")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dedbd6] px-4 text-xs font-bold text-[#4b4843] hover:bg-[#f7f6f4]">Arrange sections <ListOrdered size={14} aria-hidden="true" /></button></div>
              </Card>
              <Card>
                <h3 className="text-sm font-extrabold text-[#302e2b]">Publish workflow</h3>
                <ol className="mt-4 grid gap-3">
                  {["Edit your content", "Preview the saved draft", "Publish when it is ready"].map((step, index) => <li key={step} className="flex items-center gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eaf0f3] text-[10px] font-extrabold text-[#526d80]">{index + 1}</span><span className="text-xs font-semibold text-[#56524d]">{step}</span></li>)}
                </ol>
                <p className="mt-4 border-t border-[#eeece8] pt-4 text-[11px] leading-5 text-[#85817b]">Your public pages only read the published snapshot. Draft edits and previews stay private.</p>
              </Card>
            </div>
          </>
        );

      case "profile":
        return (
          <>
            <PanelIntro eyebrow="Public homepage" title="Home & profile" description="Control the first impression: name, role, headline, introduction, calls to action, and portrait." />
            <div className="grid gap-5 xl:grid-cols-2">
              <Card className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name"><TextInput value={content.profile.name} onChange={(value) => patchProfile({ name: value })} /></Field>
                <Field label="Short name / wordmark"><TextInput value={content.profile.shortName} onChange={(value) => patchProfile({ shortName: value })} /></Field>
                <Field label="Role"><TextInput value={content.profile.role} onChange={(value) => patchProfile({ role: value })} placeholder="Computer Engineering student" /></Field>
                <Field label="Status line"><TextInput value={content.profile.status} onChange={(value) => patchProfile({ status: value })} placeholder="Learning & building" /></Field>
                <Field label="Specialty / eyebrow"><TextInput value={content.profile.specialty} onChange={(value) => patchProfile({ specialty: value })} /></Field>
                <Field label="Headline"><TextInput value={content.profile.headline} onChange={(value) => patchProfile({ headline: value })} maxLength={500} /></Field>
                <div className="sm:col-span-2"><Field label="Introduction" hint="A short paragraph displayed beside your portrait."><TextArea value={content.profile.introduction} onChange={(value) => patchProfile({ introduction: value })} rows={4} /></Field></div>
                <div className="sm:col-span-2"><Field label="Education line"><TextInput value={content.profile.educationLine} onChange={(value) => patchProfile({ educationLine: value })} /></Field></div>
              </Card>
              <Card className="space-y-4">
                <MediaField label="Portrait image" kind="image" value={content.profile.portraitUrl} onChange={(value) => patchProfile({ portraitUrl: value })} hint="Upload JPG, PNG, WebP, AVIF, or GIF up to 8 MB, or paste a public URL." />
                <Field label="Portrait alt text" hint="Describe the image for screen readers."><TextInput value={content.profile.portraitAlt} onChange={(value) => patchProfile({ portraitAlt: value })} /></Field>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="Primary button label"><TextInput value={content.profile.primaryActionLabel} onChange={(value) => patchProfile({ primaryActionLabel: value })} /></Field><Field label="Primary button link"><TextInput value={content.profile.primaryActionUrl} onChange={(value) => patchProfile({ primaryActionUrl: value })} placeholder="#projects or https://…" /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="Secondary button label"><TextInput value={content.profile.secondaryActionLabel} onChange={(value) => patchProfile({ secondaryActionLabel: value })} /></Field><Field label="Secondary button link"><TextInput value={content.profile.secondaryActionUrl} onChange={(value) => patchProfile({ secondaryActionUrl: value })} placeholder="#contact or https://…" /></Field></div>
              </Card>
            </div>
          </>
        );

      case "about":
        return <><PanelIntro eyebrow="Public section" title="About" description="Edit the section heading and every paragraph in your introduction." /><Card className="grid gap-4"><Field label="Eyebrow / section label"><TextInput value={content.about.eyebrow} onChange={(value) => patchAbout({ eyebrow: value })} /></Field><Field label="Heading"><TextInput value={content.about.title} onChange={(value) => patchAbout({ title: value })} /></Field><TextListEditor label="About paragraphs" singular="paragraph" placeholder="Write a paragraph" items={content.about.paragraphs} onChange={(paragraphs) => patchAbout({ paragraphs })} /></Card></>;

      case "education":
        return (
          <>
            <PanelIntro eyebrow="Public section" title="Education" description="Add, edit, and reorder education entries. Hide the section from Sections & order when you do not want it on the page." />
            <Card className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Eyebrow"><TextInput value={content.education.eyebrow} onChange={(value) => patchEducation({ eyebrow: value })} /></Field><Field label="Section heading"><TextInput value={content.education.title} onChange={(value) => patchEducation({ title: value })} /></Field></div>
              <div className="grid gap-4">
                {content.education.items.map((item, index) => (
                  <div key={`education-${index}`} className="rounded-2xl border border-[#e5e2de] bg-[#faf9f7] p-4 sm:p-5">
                    <div className="mb-4 flex items-center justify-between"><h3 className="text-xs font-extrabold text-[#302e2b]">Education entry {index + 1}</h3><button type="button" onClick={() => patchEducation({ items: content.education.items.filter((_, currentIndex) => currentIndex !== index) })} className="text-xs font-bold text-[#9a5b54] hover:underline">Remove</button></div>
                    <div className="grid gap-4 sm:grid-cols-2"><Field label="Institution"><TextInput value={item.institution} onChange={(value) => patchEducation({ items: content.education.items.map((entry, currentIndex) => currentIndex === index ? { ...entry, institution: value } : entry) })} /></Field><Field label="Qualification"><TextInput value={item.qualification} onChange={(value) => patchEducation({ items: content.education.items.map((entry, currentIndex) => currentIndex === index ? { ...entry, qualification: value } : entry) })} /></Field><Field label="Dates"><TextInput value={item.period} onChange={(value) => patchEducation({ items: content.education.items.map((entry, currentIndex) => currentIndex === index ? { ...entry, period: value } : entry) })} placeholder="2024 – present" /></Field><Field label="Location"><TextInput value={item.location} onChange={(value) => patchEducation({ items: content.education.items.map((entry, currentIndex) => currentIndex === index ? { ...entry, location: value } : entry) })} /></Field><div className="sm:col-span-2"><Field label="Description"><TextArea value={item.description} onChange={(value) => patchEducation({ items: content.education.items.map((entry, currentIndex) => currentIndex === index ? { ...entry, description: value } : entry) })} rows={3} /></Field></div></div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addEducation} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-[#d9d5cf] px-4 text-xs font-bold text-[#526d80] hover:bg-[#eaf0f3]"><Plus size={15} aria-hidden="true" />Add education</button>
            </Card>
          </>
        );

      case "focus":
        return <><PanelIntro eyebrow="Public section" title="Focus areas" description="Describe the themes you are exploring and change the list order at any time." /><Card className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Eyebrow"><TextInput value={content.focus.eyebrow} onChange={(value) => patchFocus({ eyebrow: value })} /></Field><Field label="Section heading"><TextInput value={content.focus.title} onChange={(value) => patchFocus({ title: value })} /></Field></div><Field label="Supporting description"><TextArea value={content.focus.description} onChange={(value) => patchFocus({ description: value })} rows={3} /></Field><TextListEditor label="Focus areas" singular="area" placeholder="Embedded systems" items={content.focus.items} onChange={(items) => patchFocus({ items })} /></Card></>;

      case "skills":
        return (
          <>
            <PanelIntro eyebrow="Public section" title="Skills & toolkit" description="Build skill groups and topic lists. The portfolio does not turn these into proficiency scores." />
            <Card className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Eyebrow"><TextInput value={content.skills.eyebrow} onChange={(value) => patchSkills({ eyebrow: value })} /></Field><Field label="Section heading"><TextInput value={content.skills.title} onChange={(value) => patchSkills({ title: value })} /></Field></div><Field label="Supporting description"><TextArea value={content.skills.description} onChange={(value) => patchSkills({ description: value })} rows={3} /></Field>
              <div className="grid gap-4">{content.skills.groups.map((group, index) => (
                <div key={`skill-${index}`} className="rounded-2xl border border-[#e5e2de] bg-[#faf9f7] p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-3"><h3 className="text-xs font-extrabold text-[#302e2b]">Skill group {index + 1}</h3><button type="button" onClick={() => patchSkills({ groups: content.skills.groups.filter((_, currentIndex) => currentIndex !== index) })} className="text-xs font-bold text-[#9a5b54] hover:underline">Remove group</button></div>
                  <Field label="Group title"><TextInput value={group.title} onChange={(value) => patchSkills({ groups: content.skills.groups.map((item, currentIndex) => currentIndex === index ? { ...item, title: value } : item) })} /></Field>
                  <div className="mt-4"><TextListEditor label="Topics" singular="topic" items={group.topics} onChange={(topics) => patchSkills({ groups: content.skills.groups.map((item, currentIndex) => currentIndex === index ? { ...item, topics } : item) })} /></div>
                </div>
              ))}</div>
              <button type="button" onClick={addSkillGroup} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-[#d9d5cf] px-4 text-xs font-bold text-[#526d80] hover:bg-[#eaf0f3]"><Plus size={15} aria-hidden="true" />Add skill group</button>
            </Card>
          </>
        );

      case "process":
        return (
          <>
            <PanelIntro eyebrow="Public section" title="Your process" description="Share a learning or project process in as many steps as you need." />
            <Card className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Eyebrow"><TextInput value={content.process.eyebrow} onChange={(value) => patchProcess({ eyebrow: value })} /></Field><Field label="Section heading"><TextInput value={content.process.title} onChange={(value) => patchProcess({ title: value })} /></Field></div><Field label="Supporting description"><TextArea value={content.process.description} onChange={(value) => patchProcess({ description: value })} rows={3} /></Field>
              <div className="grid gap-3">{content.process.steps.map((step, index) => (
                <div key={`step-${index}`} className="grid gap-3 rounded-2xl border border-[#e5e2de] bg-[#faf9f7] p-4 sm:grid-cols-[0.7fr_1.3fr_auto] sm:items-end"><Field label={`Step ${index + 1}`}><TextInput value={step.title} onChange={(value) => patchProcess({ steps: content.process.steps.map((item, currentIndex) => currentIndex === index ? { ...item, title: value } : item) })} /></Field><Field label="Description"><TextInput value={step.description} onChange={(value) => patchProcess({ steps: content.process.steps.map((item, currentIndex) => currentIndex === index ? { ...item, description: value } : item) })} /></Field><button type="button" aria-label="Remove process step" onClick={() => patchProcess({ steps: content.process.steps.filter((_, currentIndex) => currentIndex !== index) })} className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0ddd8] text-[#9a5b54] hover:bg-rose-50"><X size={15} aria-hidden="true" /></button></div>
              ))}</div>
              <button type="button" onClick={addStep} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-[#d9d5cf] px-4 text-xs font-bold text-[#526d80] hover:bg-[#eaf0f3]"><Plus size={15} aria-hidden="true" />Add step</button>
            </Card>
          </>
        );

      case "projects":
        return (
          <>
            <PanelIntro eyebrow="Project library" title="Real projects, with their own stories." description="Each project has a public card and a dedicated detail page. Drafts can be hidden until their write-up is ready." />
            <Card className="mb-5 grid gap-4 sm:grid-cols-2"><Field label="Section label"><TextInput value={content.projects.eyebrow} onChange={(value) => patchProjects({ eyebrow: value })} /></Field><Field label="Section title"><TextInput value={content.projects.title} onChange={(value) => patchProjects({ title: value })} /></Field><div className="sm:col-span-2"><Field label="Section description"><TextArea value={content.projects.description} onChange={(value) => patchProjects({ description: value })} rows={2} /></Field></div><Field label="Empty state heading"><TextInput value={content.projects.emptyTitle} onChange={(value) => patchProjects({ emptyTitle: value })} /></Field><Field label="Empty state button"><TextInput value={content.projects.emptyLinkLabel} onChange={(value) => patchProjects({ emptyLinkLabel: value })} /></Field><div className="sm:col-span-2"><Field label="Empty state description"><TextArea value={content.projects.emptyDescription} onChange={(value) => patchProjects({ emptyDescription: value })} rows={2} /></Field></div><div className="sm:col-span-2"><Field label="Empty state link"><TextInput value={content.projects.emptyLinkUrl} onChange={(value) => patchProjects({ emptyLinkUrl: value })} placeholder="https://…" /></Field></div></Card>
            <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
              <Card className="h-fit p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2"><div><h3 className="text-sm font-extrabold text-[#302e2b]">Project cards</h3><p className="mt-1 text-[11px] text-[#85817b]">{visibleProjects.length} visible on the site</p></div><button type="button" onClick={addProject} aria-label="Add project" className="grid h-9 w-9 place-items-center rounded-full bg-[#4f6f86] text-white hover:bg-[#3d5a70]"><Plus size={17} aria-hidden="true" /></button></div>
                <div className="mt-4 grid gap-2">
                  {content.projects.items.length === 0 && <p className="rounded-xl bg-[#faf9f7] p-3 text-xs leading-5 text-[#85817b]">No project entries yet. Add a real project when its details are ready.</p>}
                  {content.projects.items.map((project, index) => (
                    <div key={project.id} className={`flex items-start gap-1 rounded-xl border p-2 ${selectedProjectId === project.id ? "border-[#8aa1b1] bg-[#edf2f5]" : "border-[#ebe8e4] bg-white"}`}>
                      <button type="button" onClick={() => setSelectedProjectId(project.id)} className="min-w-0 flex-1 px-2 py-1 text-left"><span className="block truncate text-xs font-bold text-[#302e2b]">{project.title}</span><span className="mt-1 block text-[10px] text-[#85817b]">{project.visible ? "Visible" : "Hidden"} · /work/{project.slug}</span></button>
                      <div className="grid shrink-0 gap-1"><button type="button" aria-label="Move project up" disabled={index === 0} onClick={() => moveProject(index, -1)} className="grid h-7 w-7 place-items-center rounded-md text-[#6a6660] hover:bg-white disabled:opacity-30"><ArrowUp size={13} aria-hidden="true" /></button><button type="button" aria-label="Move project down" disabled={index === content.projects.items.length - 1} onClick={() => moveProject(index, 1)} className="grid h-7 w-7 place-items-center rounded-md text-[#6a6660] hover:bg-white disabled:opacity-30"><ArrowDown size={13} aria-hidden="true" /></button></div>
                    </div>
                  ))}
                </div>
              </Card>

              {selectedProject ? (
                <Card className="grid gap-5">
                  <div className="flex flex-col gap-3 border-b border-[#eeece8] pb-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#526d80]">Project detail editor</p><h3 className="mt-1 text-lg font-extrabold text-[#302e2b]">{selectedProject.title}</h3></div><button type="button" onClick={() => { if (window.confirm(`Remove “${selectedProject.title}” from the draft?`)) { const remaining = content.projects.items.filter((project) => project.id !== selectedProject.id); patchProjects({ items: remaining }); setSelectedProjectId(remaining[0]?.id ?? null); } }} className="text-xs font-bold text-[#9a5b54] hover:underline">Delete project</button></div>
                  <Toggle label="Show this project on the public work section" description="Hidden projects remain saved as drafts and their detail page is not public." checked={selectedProject.visible} onChange={(visible) => patchProject(selectedProject.id, { visible })} />
                  <Toggle label="Feature this project" checked={selectedProject.featured} onChange={(featured) => patchProject(selectedProject.id, { featured })} />
                  <div className="grid gap-4 sm:grid-cols-2"><Field label="Project title"><TextInput value={selectedProject.title} onChange={(title) => patchProject(selectedProject.id, { title, slug: selectedProject.slug.startsWith("new-project-") ? slugify(title) || selectedProject.slug : selectedProject.slug })} /></Field><Field label="URL slug" hint="Lowercase letters, numbers, and hyphens; used at /work/your-slug."><TextInput value={selectedProject.slug} onChange={(slug) => patchProject(selectedProject.id, { slug: slugify(slug) })} /></Field><Field label="Subtitle"><TextInput value={selectedProject.subtitle} onChange={(subtitle) => patchProject(selectedProject.id, { subtitle })} /></Field><Field label="Category"><TextInput value={selectedProject.category} onChange={(category) => patchProject(selectedProject.id, { category })} placeholder="Embedded systems" /></Field><Field label="Year"><TextInput value={selectedProject.year} onChange={(year) => patchProject(selectedProject.id, { year })} placeholder="2026" /></Field><Field label="Role"><TextInput value={selectedProject.role} onChange={(role) => patchProject(selectedProject.id, { role })} /></Field><Field label="Timeline"><TextInput value={selectedProject.timeline} onChange={(timeline) => patchProject(selectedProject.id, { timeline })} /></Field><div className="sm:col-span-2"><Field label="Card summary"><TextArea value={selectedProject.summary} onChange={(summary) => patchProject(selectedProject.id, { summary })} rows={3} /></Field></div></div>
                  <MediaField label="Card / hero image" kind="image" value={selectedProject.coverImage} onChange={(coverImage) => patchProject(selectedProject.id, { coverImage })} /><Field label="Image alt text"><TextInput value={selectedProject.coverAlt} onChange={(coverAlt) => patchProject(selectedProject.id, { coverAlt })} /></Field>
                  <div className="grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2"><Field label="Project overview"><TextArea value={selectedProject.overview} onChange={(overview) => patchProject(selectedProject.id, { overview })} rows={5} /></Field></div><div className="sm:col-span-2"><Field label="Challenge"><TextArea value={selectedProject.challenge} onChange={(challenge) => patchProject(selectedProject.id, { challenge })} rows={5} /></Field></div><div className="sm:col-span-2"><Field label="Approach"><TextArea value={selectedProject.approach} onChange={(approach) => patchProject(selectedProject.id, { approach })} rows={5} /></Field></div><div className="sm:col-span-2"><Field label="Outcome & learning"><TextArea value={selectedProject.outcome} onChange={(outcome) => patchProject(selectedProject.id, { outcome })} rows={5} /></Field></div></div>
                  <Card className="grid gap-4 bg-[#faf9f7]">
                    <div><h4 className="text-xs font-extrabold text-[#302e2b]">Project detail headings</h4><p className="mt-1 text-[11px] text-[#85817b]">Rename the story sections and detail-page labels to fit this project.</p></div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Overview heading"><TextInput value={selectedProject.detailHeadings.overview} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, overview: value } })} /></Field>
                      <Field label="Challenge heading"><TextInput value={selectedProject.detailHeadings.challenge} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, challenge: value } })} /></Field>
                      <Field label="Approach heading"><TextInput value={selectedProject.detailHeadings.approach} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, approach: value } })} /></Field>
                      <Field label="Outcome heading"><TextInput value={selectedProject.detailHeadings.outcome} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, outcome: value } })} /></Field>
                      <Field label="Gallery heading"><TextInput value={selectedProject.detailHeadings.gallery} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, gallery: value } })} /></Field>
                      <Field label="Role label"><TextInput value={selectedProject.detailHeadings.role} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, role: value } })} /></Field>
                      <Field label="Timeline label"><TextInput value={selectedProject.detailHeadings.timeline} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, timeline: value } })} /></Field>
                      <Field label="Tools heading"><TextInput value={selectedProject.detailHeadings.tools} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, tools: value } })} /></Field>
                      <Field label="Links heading"><TextInput value={selectedProject.detailHeadings.links} onChange={(value) => patchProject(selectedProject.id, { detailHeadings: { ...selectedProject.detailHeadings, links: value } })} /></Field>
                    </div>
                  </Card>
                  <TextListEditor label="Technologies & tools" singular="technology" items={selectedProject.technologies} onChange={(technologies) => patchProject(selectedProject.id, { technologies })} />
                  <div className="rounded-2xl border border-[#e5e2de] bg-[#faf9f7] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3"><h3 className="text-xs font-extrabold text-[#302e2b]">Project gallery</h3><button type="button" onClick={() => patchProject(selectedProject.id, { gallery: [...selectedProject.gallery, ""] })} className="inline-flex items-center gap-1.5 rounded-full border border-[#d9d5cf] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#526d80] hover:bg-[#eaf0f3]"><Plus size={13} aria-hidden="true" />Add image</button></div>
                    <div className="mt-4 grid gap-4">{selectedProject.gallery.map((url, index) => <div key={`gallery-${selectedProject.id}-${index}`} className="rounded-xl border border-[#ebe8e4] bg-white p-3"><div className="mb-3 flex items-center justify-between"><p className="text-[11px] font-bold text-[#5c5852]">Gallery image {index + 1}</p><button type="button" onClick={() => patchProject(selectedProject.id, { gallery: selectedProject.gallery.filter((_, currentIndex) => currentIndex !== index) })} className="text-[10px] font-bold text-[#9a5b54] hover:underline">Remove</button></div><MediaField label={`Gallery image ${index + 1} URL`} kind="image" value={url} onChange={(nextUrl) => patchProject(selectedProject.id, { gallery: selectedProject.gallery.map((currentUrl, currentIndex) => currentIndex === index ? nextUrl : currentUrl) })} /></div>)}</div>
                    {selectedProject.gallery.length === 0 && <p className="mt-3 text-[11px] text-[#85817b]">Add images to tell the project story.</p>}
                  </div>
                  <LinkListEditor label="Project links" links={selectedProject.links} onChange={(links) => patchProject(selectedProject.id, { links })} />
                  <div className="grid gap-4 sm:grid-cols-2"><Field label="Project SEO title"><TextInput value={selectedProject.seoTitle} onChange={(seoTitle) => patchProject(selectedProject.id, { seoTitle })} /></Field><Field label="Project SEO description"><TextArea value={selectedProject.seoDescription} onChange={(seoDescription) => patchProject(selectedProject.id, { seoDescription })} rows={3} /></Field></div>
                </Card>
              ) : (
                <Card className="grid min-h-48 place-items-center text-center"><div><FolderKanban size={24} className="mx-auto text-[#7e99aa]" aria-hidden="true" /><p className="mt-3 text-sm font-bold text-[#302e2b]">Choose a project to edit</p><p className="mt-1 text-xs text-[#85817b]">Or add a new real project entry.</p><button type="button" onClick={addProject} className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#4f6f86] px-4 text-xs font-extrabold text-white hover:bg-[#3d5a70]"><Plus size={14} aria-hidden="true" />Add project</button></div></Card>
              )}
            </div>
          </>
        );

      case "resume":
        return <><PanelIntro eyebrow="Public downloads & media" title="Résumé & media" description="Upload a PDF résumé and manage its display text. The section itself can be switched on in Sections & order." /><Card className="grid gap-5"><div className="grid gap-4 sm:grid-cols-2"><Field label="Section eyebrow"><TextInput value={content.resume.eyebrow} onChange={(value) => patchResume({ eyebrow: value })} /></Field><Field label="Heading"><TextInput value={content.resume.title} onChange={(value) => patchResume({ title: value })} /></Field></div><Field label="Description"><TextArea value={content.resume.description} onChange={(value) => patchResume({ description: value })} rows={3} /></Field><MediaField label="Résumé PDF" kind="resume" value={content.resume.fileUrl} onChange={(fileUrl) => patchResume({ fileUrl })} hint="PDF only, up to 20 MB. This bucket is public-read, so anyone with the URL can access the file immediately after upload—even before the portfolio is published. Upload only a résumé intended for public access." /><div className="grid gap-4 sm:grid-cols-2"><Field label="Displayed file label"><TextInput value={content.resume.fileLabel} onChange={(value) => patchResume({ fileLabel: value })} /></Field><Field label="Download button label"><TextInput value={content.resume.buttonLabel} onChange={(value) => patchResume({ buttonLabel: value })} /></Field></div></Card></>;

      case "contact":
        return <><PanelIntro eyebrow="Public section" title="Contact & social links" description="Choose the email address, introduction, and profiles visitors can use to reach you." /><Card className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Eyebrow"><TextInput value={content.contact.eyebrow} onChange={(value) => patchContact({ eyebrow: value })} /></Field><Field label="Section heading"><TextInput value={content.contact.title} onChange={(value) => patchContact({ title: value })} /></Field></div><Field label="Supporting text"><TextArea value={content.contact.description} onChange={(value) => patchContact({ description: value })} rows={4} /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Contact email"><TextInput type="email" value={content.contact.email} onChange={(value) => patchContact({ email: value })} /></Field><Field label="Footer tagline"><TextInput value={content.contact.footerLine} onChange={(value) => patchContact({ footerLine: value })} /></Field></div><LinkListEditor label="Social profiles" links={content.contact.socialLinks} onChange={(socialLinks) => patchContact({ socialLinks })} /></Card></>;

      case "sections": {
        const ordered = [...content.sections].sort((a, b) => a.order - b.order);
        return (
          <>
            <PanelIntro eyebrow="Control what visitors see" title="Sections & order" description="Show or hide any public block and move it up or down. This also updates the order of the homepage and the links in the navigation." />
            <Card>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-bold text-[#55514b]">{ordered.filter((section) => section.visible).length} sections visible</p><span className="text-[10px] text-[#85817b]">Use the arrows to reorder</span></div>
              <ol className="grid gap-2">
                {ordered.map((section, index) => (
                  <li key={section.id} className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-[#ebe8e4] bg-[#faf9f7] p-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-[10px] font-extrabold text-[#77736d]">{String(index + 1).padStart(2, "0")}</span>
                    <div className="min-w-0"><input aria-label={`${section.id} section label`} value={section.label} onChange={(event) => patchSection(section.id, { label: event.target.value })} className="w-full max-w-xs bg-transparent text-sm font-bold text-[#302e2b] outline-none" /><p className="mt-0.5 text-[10px] text-[#85817b]">{section.id}</p></div>
                    <div className="flex items-center gap-2"><div className="flex gap-1"><button type="button" aria-label="Move section up" disabled={index === 0} onClick={() => moveSection(index, -1)} className="grid h-8 w-8 place-items-center rounded-lg border border-[#e0ddd8] bg-white text-[#6a6660] hover:text-[#526d80] disabled:opacity-30"><ArrowUp size={14} aria-hidden="true" /></button><button type="button" aria-label="Move section down" disabled={index === ordered.length - 1} onClick={() => moveSection(index, 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-[#e0ddd8] bg-white text-[#6a6660] hover:text-[#526d80] disabled:opacity-30"><ArrowDown size={14} aria-hidden="true" /></button></div><label className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[10px] font-bold text-[#5f5b55]"><input type="checkbox" checked={section.visible} onChange={(event) => patchSection(section.id, { visible: event.target.checked })} className="h-3.5 w-3.5 accent-[#4f6f86]" />Show</label></div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl bg-[#edf2f5] p-3 text-[11px] leading-5 text-[#526d80]">Hiding a section does not delete its content. Project entries have their own visibility switches in the Projects editor.</p>
            </Card>
          </>
        );
      }

      case "appearance":
        return (
          <>
            <PanelIntro eyebrow="Visual direction" title="Preset themes" description="Choose a complete visual direction. Presets adjust the palette, typography, section rhythm, and surfaces—there is no custom color picker." />
            <div className="grid gap-4 lg:grid-cols-3">
              {themeOptions.map((theme) => (
                <button key={theme.id} type="button" onClick={() => updateContent((current) => ({ ...current, theme: theme.id }))} aria-pressed={content.theme === theme.id} className={`group rounded-2xl border bg-white p-4 text-left transition-all ${content.theme === theme.id ? "border-[#4f6f86] ring-2 ring-[#4f6f86]/15" : "border-[#e5e2de] hover:border-[#a7b8c3]"}`}>
                  <div className="flex h-28 overflow-hidden rounded-xl border border-black/5" style={{ background: theme.colors[2] }}><div className="w-[36%]" style={{ background: theme.colors[1] }} /><div className="flex flex-1 flex-col justify-between p-3"><span className="h-2 w-14 rounded-full" style={{ background: theme.colors[0] }} /><div><span className="block h-2 w-full rounded-full bg-black/10" /><span className="mt-1.5 block h-2 w-3/4 rounded-full bg-black/10" /><span className="mt-3 inline-flex h-5 w-14 rounded-full" style={{ background: theme.colors[0] }} /></div></div></div>
                  <div className="mt-4 flex items-center justify-between gap-2"><h3 className="text-sm font-extrabold text-[#302e2b]">{theme.name}</h3>{content.theme === theme.id && <CheckCircle2 size={17} className="text-[#4f6f86]" aria-hidden="true" />}</div>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.11em] text-[#85817b]">{theme.style}</p><p className="mt-3 text-xs leading-5 text-[#77736d]">{theme.description}</p>
                </button>
              ))}
            </div>
            <Card className="mt-5 flex items-start gap-3"><Settings2 size={18} className="mt-0.5 shrink-0 text-[#526d80]" aria-hidden="true" /><div><h3 className="text-xs font-extrabold text-[#302e2b]">The preview uses the selected preset</h3><p className="mt-1 text-xs leading-5 text-[#77736d]">Save the draft, then open Preview to see how the palette, title treatment, section spacing, and cards work together.</p></div></Card>
          </>
        );

      case "seo":
        return <><PanelIntro eyebrow="Search & sharing" title="SEO & social preview" description="Set the homepage title, search description, and image used when the portfolio is shared." /><div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]"><Card className="grid gap-4"><Field label="SEO title"><TextInput value={content.seo.title} onChange={(value) => patchSeo({ title: value })} maxLength={300} /></Field><Field label="Meta description" hint="A concise summary for search results and link previews."><TextArea value={content.seo.description} onChange={(value) => patchSeo({ description: value })} rows={4} maxLength={1_000} /></Field><MediaField label="Share image" kind="image" value={content.seo.shareImage} onChange={(shareImage) => patchSeo({ shareImage })} hint="Used for the homepage social preview image." /></Card><Card><p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#526d80]">Search result preview</p><div className="mt-4 rounded-xl border border-[#ebe8e4] bg-[#faf9f7] p-4"><p className="truncate text-[11px] text-[#5e6b60]">nifemi-livid.vercel.app</p><h3 className="mt-1 line-clamp-2 text-lg font-medium leading-6 text-[#1a0dab]">{content.seo.title || "Page title"}</h3><p className="mt-1 line-clamp-3 text-xs leading-5 text-[#4d5156]">{content.seo.description || "Add a short description for search and social sharing."}</p></div><p className="mt-4 text-[11px] leading-5 text-[#85817b]">Individual project pages use their project-specific SEO title and description when provided.</p></Card></div></>;

      default:
        return null;
    }
  }

  return (
    <div className="admin-root min-h-screen bg-[#f4f3f1] text-[#242321]" data-theme="steel">
      <div className="min-h-screen lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className={`${mobileNavOpen ? "fixed inset-0 z-[80] block" : "hidden"} border-r border-[#e8e5e0] bg-[#fbfaf8] lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto`}>
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-[#ebe8e4] px-5 py-5"><button type="button" onClick={() => choosePanel("overview")} className="flex items-center gap-3 text-left"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#20303a] text-white"><Sparkles size={17} aria-hidden="true" /></span><span><span className="block text-sm font-extrabold tracking-[-0.03em] text-[#302e2b]">Nifemi Studio</span><span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a857e]">Portfolio editor</span></span></button><button type="button" onClick={() => setMobileNavOpen(false)} className="grid h-9 w-9 place-items-center rounded-full text-[#726e68] hover:bg-[#f0eeeb] lg:hidden" aria-label="Close dashboard navigation"><X size={18} /></button></div>
            <nav aria-label="Editor navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
              {navGroups.map((group) => <div key={group.label}><p className="px-3 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#a19c95]">{group.label}</p><div className="mt-2 grid gap-1">{group.items.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => choosePanel(id)} aria-current={activePanel === id ? "page" : undefined} className={`flex min-h-10 items-center gap-3 rounded-xl px-3 text-left text-xs font-semibold transition-colors ${activePanel === id ? "bg-[#eaf0f3] text-[#35566d]" : "text-[#66625c] hover:bg-[#f2f0ed] hover:text-[#302e2b]"}`}><Icon size={16} aria-hidden="true" /><span className="flex-1">{label}</span>{id === "projects" && <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-[#77736d]">{content.projects.items.length}</span>}</button>)}</div></div>)}
            </nav>
            <div className="border-t border-[#ebe8e4] p-3"><button type="button" onClick={() => void signOut()} className="flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-xs font-semibold text-[#77736d] transition-colors hover:bg-[#f2f0ed] hover:text-[#302e2b]"><LogOut size={16} aria-hidden="true" />Sign out<span className="ml-auto max-w-[130px] truncate text-[10px] text-[#a09b93]">{ownerEmail}</span></button></div>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="sticky top-0 z-50 border-b border-[#e8e5e0] bg-[#fbfaf8]/95 backdrop-blur">
            <div className="mx-auto flex min-h-[70px] max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3"><button type="button" onClick={() => setMobileNavOpen(true)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e5e2de] text-[#5e5a54] lg:hidden" aria-label="Open dashboard navigation"><ChevronDown size={16} className="rotate-[-90deg]" aria-hidden="true" /></button><div className="min-w-0"><p className="hidden text-[9px] font-bold uppercase tracking-[0.14em] text-[#aaa49d] sm:block">Content studio</p><h1 className="truncate text-sm font-extrabold text-[#302e2b] sm:mt-0.5 sm:text-base">{panelNames[activePanel]}</h1></div></div>
              <div className="flex shrink-0 items-center gap-2"><span className={`hidden items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-bold sm:inline-flex ${dirty ? "bg-amber-50 text-amber-800" : "bg-[#edf2ef] text-[#54775c]"}`}><span className={`h-1.5 w-1.5 rounded-full ${dirty ? "bg-amber-500" : "bg-emerald-600"}`} />{dirty ? "Unsaved" : "Saved"}</span><button type="button" onClick={() => void openPreview()} aria-label="Preview draft" disabled={saving} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#dcd8d2] bg-white px-3 text-[10px] font-bold text-[#4f4b45] hover:bg-[#f7f6f4] disabled:opacity-50 sm:px-4 sm:text-xs"><Eye size={14} aria-hidden="true" /><span className="hidden sm:inline">Preview</span></button><button type="button" onClick={() => void saveDraft()} aria-label="Save draft" disabled={saving || !dirty} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#dcd8d2] bg-white px-3 text-[10px] font-bold text-[#4f4b45] hover:bg-[#f7f6f4] disabled:cursor-not-allowed disabled:opacity-45 sm:px-4 sm:text-xs"><Save size={14} aria-hidden="true" /><span className="hidden sm:inline">{saving ? "Saving" : "Save"}</span></button><button type="button" onClick={() => setPublishDialog(true)} aria-label="Publish draft" disabled={publishing} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#4f6f86] px-3 text-[10px] font-extrabold text-white transition-colors hover:bg-[#3d5a70] disabled:opacity-50 sm:px-4 sm:text-xs"><Send size={13} aria-hidden="true" /><span className="hidden sm:inline">Publish</span></button></div>
            </div>
          </header>

          <main id="main-content" className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {status && <div role={statusError ? "alert" : "status"} className={`mb-5 flex items-start gap-2 rounded-xl border px-4 py-3 text-xs leading-5 ${statusError ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-900"}`}>{statusError ? <CircleHelp size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> : <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}{status}</div>}
            {renderPanel()}
            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e1dc] pt-4 text-[10px] text-[#8b867e]"><span>{savedAt ? `Draft last saved ${new Date(savedAt).toLocaleString()}` : "No draft save recorded yet"}</span><span>{publishedAt ? `Last published ${new Date(publishedAt).toLocaleString()}` : "Nothing published yet"}</span></footer>
          </main>
        </div>
      </div>

      {publishDialog && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPublishDialog(false); }}><section role="dialog" aria-modal="true" aria-labelledby="publish-title" className="w-full max-w-md rounded-2xl border border-[#e5e2de] bg-white p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf0f3] text-[#526d80]"><Send size={17} aria-hidden="true" /></span><h2 id="publish-title" className="mt-4 text-xl font-extrabold tracking-[-0.04em] text-[#302e2b]">Publish this version?</h2><p className="mt-2 text-sm leading-6 text-[#77736d]">This replaces the public portfolio with the saved draft. Your previous live version is not changed until you confirm.</p></div><button type="button" onClick={() => setPublishDialog(false)} aria-label="Close publish dialog" className="grid h-8 w-8 place-items-center rounded-full text-[#77736d] hover:bg-[#f3f1ee]"><X size={17} /></button></div><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setPublishDialog(false)} className="min-h-10 rounded-full border border-[#dedbd6] px-4 text-xs font-bold text-[#4d4943] hover:bg-[#f7f6f4]">Not yet</button><button type="button" disabled={publishing || saving} onClick={() => void publishDraft()} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#4f6f86] px-4 text-xs font-extrabold text-white hover:bg-[#3d5a70] disabled:opacity-50">{publishing ? "Publishing…" : "Publish now"}<ArrowRight size={14} aria-hidden="true" /></button></div></section></div>}
    </div>
  );
}
