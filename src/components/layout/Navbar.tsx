"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Focus", href: "#skills" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#191817] text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="#home"
          onClick={closeMenu}
          aria-label="Nifemi Osadare, home"
          className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandMark />
          <span className="text-lg font-extrabold uppercase leading-none tracking-[-0.055em] sm:text-xl">
            Nifemi<span className="text-accent">.</span>
          </span>
          <span className="hidden border-l border-white/20 pl-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/50 sm:inline-block">
            Osadare
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/65 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors hover:border-accent hover:bg-accent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="neumorphic-menu-button inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`${open ? "block" : "hidden"} border-t border-white/10 bg-[#191817] px-5 pb-5 md:hidden`}
      >
        <div className="mx-auto grid max-w-[1280px] gap-1 pt-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={open ? 0 : -1}
              className="rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-[0.1em] text-white/75 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={closeMenu}
            tabIndex={open ? 0 : -1}
            className="mt-2 inline-flex items-center justify-between rounded-lg bg-accent px-3 py-3 text-sm font-bold uppercase tracking-[0.1em] text-ink"
          >
            Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
