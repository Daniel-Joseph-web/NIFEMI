import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import type { PortfolioContent } from "@/types/portfolio";

export default function PortfolioShell({
  content,
  children,
  preview = false,
  livePreview = false,
  hideNavigation = false,
  homePrefix = "",
}: {
  content: PortfolioContent;
  children: ReactNode;
  preview?: boolean;
  livePreview?: boolean;
  hideNavigation?: boolean;
  homePrefix?: string;
}) {
  return (
    <div className="site-theme" data-theme={content.theme}>
      {preview && !livePreview && (
        <div className="relative z-[60] flex flex-wrap items-center justify-between gap-3 bg-navy px-5 py-3 text-white sm:px-8">
          <p className="text-xs font-semibold tracking-wide">Draft preview <span className="text-white/55">· only you can see this</span></p>
          <Link href="/dashboard" className="rounded-full border border-white/25 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-accent-soft hover:text-ink">Back to editor</Link>
        </div>
      )}
      {!hideNavigation && <Navbar content={content} homePrefix={homePrefix} />}
      {children}
    </div>
  );
}
