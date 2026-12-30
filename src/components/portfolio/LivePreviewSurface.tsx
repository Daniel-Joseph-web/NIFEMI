"use client";

import { useEffect, useState } from "react";
import LivePortfolioRenderer from "@/components/portfolio/LivePortfolioRenderer";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { normalizePortfolioContent } from "@/lib/portfolio-content";
import type { PortfolioContent } from "@/types/portfolio";

const UPDATE_MESSAGE = "nifemi:portfolio-preview:update";
const READY_MESSAGE = "nifemi:portfolio-preview:ready";

export default function LivePreviewSurface({ initialContent }: { initialContent: PortfolioContent }) {
  const [content, setContent] = useState(initialContent);
  const [projectSlug, setProjectSlug] = useState<string | null>(null);

  useEffect(() => {
    function receivePreviewUpdate(event: MessageEvent<unknown>) {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (!event.data || typeof event.data !== "object") return;

      const message = event.data as { type?: unknown; content?: unknown };
      if (message.type !== UPDATE_MESSAGE) return;

      const nextContent = normalizePortfolioContent(message.content);
      setContent(nextContent);
      setProjectSlug((currentSlug) => currentSlug && nextContent.projects.items.some(
        (project) => project.slug === currentSlug && project.visible,
      ) ? currentSlug : null);
    }

    window.addEventListener("message", receivePreviewUpdate);
    if (window.parent !== window) {
      window.parent.postMessage({ type: READY_MESSAGE }, window.location.origin);
    }
    return () => window.removeEventListener("message", receivePreviewUpdate);
  }, []);

  const project = projectSlug
    ? content.projects.items.find((item) => item.slug === projectSlug && item.visible)
    : undefined;

  if (project) {
    return (
      <ProjectDetail
        content={content}
        project={project}
        preview
        livePreview
        onBackToPortfolio={() => setProjectSlug(null)}
      />
    );
  }

  return (
    <LivePortfolioRenderer content={content} onPreviewProject={setProjectSlug} />
  );
}
