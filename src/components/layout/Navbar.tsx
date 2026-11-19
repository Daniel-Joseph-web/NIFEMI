"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Menu, Send, X } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Real URL links and section IDs */
const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

/* ==========================================
   CLAYMORPHISM STYLES (compact version)
========================================== */

/* Dark navy clay tray (the bento pill, menu button) */
const clayTray: CSSProperties = {
  background: "linear-gradient(145deg, #0d2559 0%, #061331 100%)",
  boxShadow: [
    "5px 7px 14px rgba(0,0,0,0.5)",
    "-3px -3px 8px rgba(60,140,255,0.1)",
    "inset 2px 2px 4px rgba(130,190,255,0.2)",
    "inset -2px -3px 6px rgba(0,0,0,0.5)",
  ].join(", "),
};

/* Glossy cyan clay (active link pill, Let's Connect) */
const clayCyan: CSSProperties = {
  background:
    "linear-gradient(145deg, #7af3ff 0%, #18bcff 55%, #0a7bff 100%)",
  boxShadow: [
    "0 5px 12px rgba(0,150,255,0.4)",
    "inset 1px 2px 3px rgba(255,255,255,0.7)",
    "inset -2px -3px 6px rgba(0,70,190,0.5)",
  ].join(", "),
};

/* Small dark clay bubble that holds the paper-plane icon */
const clayBubble: CSSProperties = {
  background: "linear-gradient(145deg, #0d2559 0%, #061331 100%)",
  boxShadow: [
    "2px 2px 5px rgba(0,60,140,0.5)",
    "inset 1px 1px 2px rgba(130,190,255,0.4)",
    "inset -1px -1px 3px rgba(0,0,0,0.55)",
  ].join(", "),
};

/* Fades the glass background out at the bottom so there is no hard edge */
const fadeMask: CSSProperties = {
  maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
};

export default function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Lock scroll-spy while smooth scrolling from a click
  const isManualScroll = useRef(false);
  const releaseLock = useRef<(() => void) | null>(null);

  /* Glass background once the page has scrolled */
  useEffect(() => {
    /* Read every possible scroller (window, <html>, <body>) and listen in the
       capture phase, so this still works if the page is scrolled by <body>
       instead of the window (a common mobile CSS setup). */
    const onScroll = () => {
      const y = Math.max(
        window.scrollY,
        document.documentElement.scrollTop,
        document.body.scrollTop
      );
      setScrolled(y > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });

    // Check initial scroll position asynchronously
    const frameId = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  /* Subscribe to URL hash changes */
  useEffect(() => {
    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "");
      if (navLinks.some((link) => link.id === hashId)) {
        setActive(hashId);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    const frameId = requestAnimationFrame(handleHashChange);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  /* Scroll-spy with IntersectionObserver */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScroll.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Close mobile menu with Escape */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* Close mobile menu when tapping anywhere outside the header */
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  /* Close mobile menu if the screen grows to desktop size (rotate / resize) */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Handle smooth scrolling and moving the pill to the clicked tab */
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    // No matching section on the page: let the link behave normally.
    if (!el) return;

    e.preventDefault();
    setActive(id);
    setOpen(false);

    // Update URL hash without causing an instant browser jump
    window.history.pushState(null, "", `#${id}`);

    /* Lock scroll-spy until the smooth scroll actually finishes. A fixed
       timer was too short for tall sections on phones, so the highlight
       jumped around mid-scroll. We release on "scrollend", on any touch or
       wheel input from the user, or after a safety timeout. */
    releaseLock.current?.();
    isManualScroll.current = true;

    const timeoutId = window.setTimeout(() => release(), 2000);
    function release() {
      isManualScroll.current = false;
      window.clearTimeout(timeoutId);
      window.removeEventListener("scrollend", release, true);
      window.removeEventListener("touchstart", release);
      window.removeEventListener("wheel", release);
      releaseLock.current = null;
    }
    releaseLock.current = release;
    window.addEventListener("scrollend", release, { once: true, capture: true });
    window.addEventListener("touchstart", release, { once: true, passive: true });
    window.addEventListener("wheel", release, { once: true, passive: true });

    /* Scroll with scrollIntoView instead of window.scrollTo. scrollTo only
       moves the window, so it does nothing when the page is actually
       scrolled by <html> or <body> (e.g. overflow-x: hidden on mobile).
       scrollIntoView moves whichever element really scrolls. The scroll
       margin keeps the section clear of the fixed navbar. */
    const navbarOffset = navRef.current?.offsetHeight ?? 65;
    el.style.scrollMarginTop = `${navbarOffset}px`;

    // Wait one frame so the closing mobile menu doesn't interrupt the scroll
    requestAnimationFrame(() => {
      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <motion.header
      ref={headerRef}
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${jakarta.className} fixed inset-x-0 top-0 z-50`}
    >
      {/* ---------- BLENDING LAYERS ---------- */}

      {/* 1. Soft dark fade at the top */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#020817]/60 via-[#020817]/20 to-transparent transition-opacity duration-500 ${
          scrolled || open ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* 2. Frosted glass on scroll */}
      <div
        aria-hidden
        style={open ? undefined : fadeMask}
        className={`pointer-events-none absolute inset-0 -z-10 bg-[#020817]/70 backdrop-blur-lg transition-opacity duration-500 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />

      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto] items-center px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-[4.3%] lg:py-3.5"
      >
        {/* ---------- LOGO ---------- */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "home")}
          aria-label="Nifemi, back to top"
          className="flex w-fit items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          <Image
            src="/images/logo-mark.png"
            alt=""
            width={256}
            height={230}
            priority
            className="h-6 w-auto drop-shadow-[0_3px_6px_rgba(0,140,255,0.5)] sm:h-7"
          />
          <span className="text-xs font-medium uppercase tracking-[0.4em] text-white sm:text-sm">
            Nifemi
          </span>
        </Link>

        {/* ---------- CENTER BENTO TABS PILL (DESKTOP) ---------- */}
        <ul
          style={clayTray}
          className="isolate hidden items-center gap-0.5 rounded-full p-1 lg:flex"
        >
          {navLinks.map(({ label, href, id }) => {
            const isActive = active === id;
            return (
              <li key={id} className="relative">
                <Link
                  href={href}
                  onClick={(e) => handleNavClick(e, id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative block rounded-full px-4 py-1.5 text-[13px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${
                    isActive
                      ? "font-bold text-[#001326]"
                      : "font-medium text-slate-300 hover:text-white"
                  }`}
                >
                  {/* Sliding Cyan Pill Background */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 32,
                      }}
                      style={clayCyan}
                      className="absolute inset-0 -z-10 rounded-full"
                    >
                      <span className="absolute left-3 top-0.5 h-1.5 w-1/2 rounded-full bg-white/50 blur-[2px]" />
                    </motion.span>
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ---------- RIGHT SIDE ---------- */}
        <div className="flex items-center justify-self-end">
          {/* Let's Connect */}
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            style={clayCyan}
            className="relative hidden items-center gap-2 rounded-full py-1 pl-4 pr-1 text-[13px] font-bold text-[#001326] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 lg:inline-flex"
          >
            <span className="absolute left-4 top-0.5 h-1.5 w-1/3 rounded-full bg-white/50 blur-[2px]" />
            Let&apos;s Connect
            <span
              style={clayBubble}
              className="flex h-7 w-7 items-center justify-center rounded-full"
            >
              <Send size={13} className="text-cyan-300" />
            </span>
          </Link>

          {/* Menu button (mobile / tablet) */}
          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            style={clayTray}
            whileTap={reduce ? undefined : { scale: 0.92 }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </nav>

      {/* ---------- MOBILE MENU ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain lg:hidden"
          >
            <ul className="divide-y divide-white/10 border-t border-white/10 px-4 pb-3 sm:px-6">
              {navLinks.map(({ label, href, id }) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <Link
                      href={href}
                      onClick={(e) => handleNavClick(e, id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex w-full touch-manipulation items-center justify-between py-4 text-base transition-colors ${
                        isActive
                          ? "font-semibold text-cyan-400"
                          : "font-medium text-slate-200 hover:text-cyan-300"
                      }`}
                    >
                      {label}
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]" />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, "contact")}
                  className="flex w-full touch-manipulation items-center justify-between py-4 text-base font-semibold text-cyan-400"
                >
                  Let&apos;s Connect
                  <Send size={16} />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}