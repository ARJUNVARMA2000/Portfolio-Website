import Link from "next/link";
import { SITE } from "@/content/site";
import { Icon } from "@/components/icons";
import { PointField } from "./point-field";

export function Hero() {
  return (
    <section aria-label="Introduction" className="hero relative isolate overflow-hidden border-b border-line">
      <div className="relative mx-auto max-w-wrap px-5 sm:px-8">
        <div className="hero-copy relative z-10 w-fit">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[12px] font-medium tracking-[-0.01em] text-muted sm:gap-x-4 sm:text-[13px]">
            <span className="flex items-center gap-2">
              <Icon name="pin" size={16} />{SITE.location}, NY
            </span>
            <span aria-hidden className="h-3.5 w-px bg-slate-300" />
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="ml-0.5 size-[7px] rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" />
              {SITE.availabilityShort}
            </span>
          </div>
          <h1 className="hero-name font-display">
            {SITE.name}<span aria-hidden className="text-accent">.</span>
          </h1>
          <p className="hero-role font-display font-medium">{SITE.role}</p>
          <p className="hero-bio text-muted">
            I build forecasting models and AI agents. I’m finishing my M.S. in Data Science at <strong>Columbia University</strong>. I’ve worked at <strong>Novo Nordisk</strong> and <strong>ZS Associates</strong>.
          </p>
          <div className="hero-actions flex items-center">
            <Link href="/#work" className="group inline-flex h-[50px] items-center justify-center gap-3 rounded-full bg-accent px-6 font-display text-[15px] font-medium text-white transition-colors hover:bg-accent-text">
              View work <span className="transition-transform group-hover:translate-y-0.5"><Icon name="down" /></span>
            </Link>
            <span aria-hidden className="mx-3 h-6 w-px bg-slate-300 sm:mx-5" />
            <a href={SITE.github} aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer"><Icon name="github" size={22} /></a>
            <a href={SITE.linkedin} aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={23} /></a>
            <a href={`mailto:${SITE.email}`} aria-label="Email Arjun" title={SITE.email}><Icon name="mail" size={22} /></a>
          </div>
        </div>
        <PointField />
      </div>
    </section>
  );
}
