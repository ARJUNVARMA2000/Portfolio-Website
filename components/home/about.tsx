import Link from "next/link";
import Image from "next/image";
import { EDUCATION } from "@/content/site";
import { SKILLS } from "@/content/skills";
import { Section } from "@/components/section";
import { Icon } from "@/components/icons";

const CAPABILITIES = [
  { title: "Forecasting & evaluation", project: "DEUCE Tennis Forecast", href: "/work/deuce-tennis-forecast#evidence" },
  { title: "Agent workflows", project: "Airbnb Data Analyst Agent", href: "/work/airbnb-data-analyst-agent#trace" },
  { title: "Production ML", project: "BTC Early Detection", href: "/work/btc-early-detection" },
  { title: "Retrieval & citations", project: "Filing Intelligence RAG", href: "/work/filing-intelligence-rag" },
];

export function About() {
  return (
    <Section id="about" label="About me">
      <div className="grid gap-8 md:grid-cols-[28%_1fr] md:gap-12">
        <Image src="/images/profile.png" alt="Arjun Varma" width={1024} height={1536} sizes="(min-width: 768px) 332px, 156px"
          className="aspect-square w-[156px] rounded-2xl object-cover object-[50%_20%] md:aspect-[4/5] md:w-full" />
        <div>
          <p className="max-w-[54ch] text-[21px] leading-snug sm:text-[25px]">
            I spent three years at ZS in Pune before moving to New York for my master’s at Columbia.
            Outside work, I follow tennis and football closely enough to build forecasting models for both.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {EDUCATION.map(({ school, period, degree, note }) => (
              <div key={school}>
                <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">{school}</h3>
                <p className="mt-1">{degree}</p>
                <p className="mt-1 text-sm text-muted">{period}</p>
                <p className="mt-2 text-[15px] leading-snug text-muted">{note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-x-6 sm:grid-cols-2">
            {CAPABILITIES.map(({ title, href, project }) => (
              <Link key={href} href={href} className="group flex items-center justify-between gap-2 border-t border-line py-4">
                <div>
                  <h3 className="font-display text-[15px] font-medium">{title}</h3>
                  <p className="mt-1 text-[15px] text-muted group-hover:text-accent-text">{project}</p>
                </div>
                <span className="text-accent-text transition-transform group-hover:translate-x-1"><Icon name="right" /></span>
              </Link>
            ))}
          </div>
          <details className="experience-detail border-y border-line">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between font-display text-[15px] font-medium">
              All skills <span aria-hidden className="disclosure-icon text-xl text-accent-text">+</span>
            </summary>
            <dl className="grid gap-5 pb-6 sm:grid-cols-2">
              {Object.entries(SKILLS).map(([category, skills]) => (
                <div key={category}>
                  <dt className="mb-2 font-display text-sm font-medium">{category}</dt>
                  <dd className="text-[15px] leading-relaxed text-muted">{skills.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </Section>
  );
}
