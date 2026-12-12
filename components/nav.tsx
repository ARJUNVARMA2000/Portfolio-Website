"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/content/site";
import { Icon, Monogram } from "./icons";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
];

export function Nav() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isCaseStudy = usePathname()?.startsWith("/work");

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menu.current?.focus();
      }
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [mobileOpen]);

  const resume = (
    <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent-text">
      Resume <Icon name="upRight" size={15} />
    </a>
  );

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-lg">
      <nav aria-label="Main" className="relative mx-auto flex h-[calc(var(--nav-height)-1px)] max-w-wrap items-center justify-between gap-3 px-5 font-display text-[14px] font-medium sm:px-8">
        <Link href="/" aria-label={SITE.name} onClick={() => setMobileOpen(false)} className="flex min-h-11 items-center transition-colors hover:text-accent-text">
          <Monogram />
        </Link>
        <div className="hidden gap-6 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-10">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center transition-colors hover:text-accent-text">
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-5 lg:gap-7">
          <div className="hidden sm:block">{resume}</div>
          <button
            type="button"
            onClick={(event) => {
              setMobileOpen(false);
              event.currentTarget.focus();
              window.dispatchEvent(new Event("open-ask"));
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-[18px] text-white transition-colors hover:bg-accent-text"
          >
            <Icon name="sparkle" size={17} /> Ask AI
            <kbd className="ml-1 hidden font-display text-xs text-white/75 lg:inline">⌘K</kbd>
          </button>
          <button
            ref={menu}
            type="button"
            aria-label="Sections"
            aria-expanded={mobileOpen}
            aria-controls="mobile-sections"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="-mr-2 grid size-11 place-items-center rounded-full md:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} size={21} />
          </button>
        </div>
        {mobileOpen && (
          <div id="mobile-sections" className="absolute inset-x-0 top-full grid border-y border-line bg-surface px-5 py-2 text-base shadow-xl md:hidden">
            {LINKS.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="flex min-h-12 items-center justify-between border-b border-line">
                {label}<Icon name="down" size={16} />
              </Link>
            ))}
            <div className="sm:hidden">{resume}</div>
          </div>
        )}
      </nav>
      {isCaseStudy && <div data-progress aria-hidden className="reading-progress absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent" />}
    </header>
  );
}
