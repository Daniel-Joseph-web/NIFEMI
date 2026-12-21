"use client";

import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Focus from "@/components/sections/Focus";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Resume from "@/components/sections/Resume";
import Skills from "@/components/sections/Skills";
import PortfolioShell from "@/components/portfolio/PortfolioShell";
import type { PortfolioContent, PortfolioSectionId } from "@/types/portfolio";

export default function LivePortfolioRenderer({
  content,
  onPreviewProject,
}: {
  content: PortfolioContent;
  onPreviewProject: (slug: string) => void;
}) {
  const renderSection = (id: PortfolioSectionId) => {
    switch (id) {
      case "hero": return <Hero content={content} />;
      case "projects": return <Projects content={content} preview livePreview onPreviewProject={onPreviewProject} />;
      case "about": return <About content={content} />;
      case "education": return <Education content={content} />;
      case "focus": return <Focus content={content} />;
      case "skills": return <Skills content={content} />;
      case "process": return <Process content={content} />;
      case "resume": return <Resume content={content} />;
      case "contact": return <Contact content={content} />;
    }
  };

  const orderedSections = content.sections
    .filter((section) => section.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <PortfolioShell content={content} preview livePreview>
      <main id="main-content">
        {orderedSections.map((section) => <div key={section.id}>{renderSection(section.id)}</div>)}
      </main>
    </PortfolioShell>
  );
}
