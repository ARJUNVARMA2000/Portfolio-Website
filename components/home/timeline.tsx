import { EXPERIENCE } from "@/content/experience";
import { SITE } from "@/content/site";
import { Section } from "@/components/section";
import { Icon } from "@/components/icons";

export function Timeline() {
  return (
    <Section
      id="experience"
      label="Experience"
      className="border-y border-line bg-bg"
      action={
        <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-display text-sm font-medium text-accent-text">
          Resume <Icon name="upRight" size={16} />
        </a>
      }
    >
      <div className="divide-y divide-line border-t border-line">
        {EXPERIENCE.map(({ org, location, period, roles, footnote }) => (
          <article key={org} className="grid gap-x-8 gap-y-3 py-7 last:pb-0 md:grid-cols-[31%_minmax(0,1fr)]">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.045em]">{org}</h3>
              <p className="mt-1.5 text-[15px] text-muted">{period} · {location}</p>
            </div>
            <div>
              <p className="font-display text-[17px] font-medium tracking-[-0.02em]">{roles[0].title}</p>
              <p className="mt-2 max-w-[74ch] text-[17px] leading-relaxed text-muted">{roles[0].bullets[0]}</p>
              <details className="experience-detail mt-1">
                <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-display text-[13px] font-medium text-accent-text">
                  Role details <span aria-hidden className="disclosure-icon text-lg">+</span>
                </summary>
                <div className="mt-2 space-y-5 border-l-2 border-accent pl-5">
                  {roles.map((role) => (
                    <div key={role.title}>
                      <h4 className="font-display text-base font-medium">{role.title}</h4>
                      <p className="mt-1 text-sm text-muted">{role.period}</p>
                      <ul className="mt-2 list-disc space-y-2 pl-4 text-base leading-relaxed text-muted marker:text-accent">
                        {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    </div>
                  ))}
                  {footnote && <p className="text-sm leading-relaxed text-muted">{footnote}</p>}
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
