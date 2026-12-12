import { SITE } from "@/content/site";
import { Icon, Monogram } from "@/components/icons";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto max-w-wrap px-5 pb-7 pt-14 sm:px-8 sm:pt-20">
        <h2 className="font-display text-lg font-medium text-accent-term">Get in touch</h2>
        <a href={`mailto:${SITE.email}`} className="group mt-4 inline-flex min-h-11 items-center gap-3 font-display text-[clamp(1.4rem,6.4vw,4.75rem)] font-medium leading-tight tracking-[-0.065em] transition-colors hover:text-accent-term">
          {SITE.email}
          <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 [&_svg]:size-[0.78em]"><Icon name="upRight" /></span>
        </a>
        <p className="mt-4 text-base text-term-muted">{SITE.availability}</p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-white/15 pt-5">
          <div className="flex items-center gap-4 font-display text-sm"><Monogram /> {SITE.name}</div>
          <div className="flex gap-5 font-display text-sm">
            {[["GitHub", SITE.github], ["LinkedIn", SITE.linkedin], ["Resume", SITE.resume]].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 transition-colors hover:text-accent-term">
                {label} <Icon name="upRight" size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
