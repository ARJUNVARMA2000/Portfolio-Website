import Image from "next/image";
import Link from "next/link";
import { FEATURED_PROJECTS } from "@/content/project-catalog";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { CaseStudy, CaseSection } from "@/content/case-studies";
import { MultiAgentDiagram } from "@/components/diagrams/multi-agent-diagram";
import { TraceReplay } from "@/components/diagrams/trace-replay";
import { ForecastAnatomy } from "@/components/diagrams/forecast-anatomy";
import { DeuceScreens } from "@/components/diagrams/deuce-screens";
import { RiskTimeline } from "@/components/diagrams/risk-timeline";
import { CitationStack } from "@/components/diagrams/citation-stack";
import { ProjectActions } from "@/components/project-actions";
import { AskProjectButton } from "@/components/chat/ask-project-button";
import { FactSheet } from "./fact-sheet";
import { CitedMetrics } from "./cited-metric";
import { ProjectSummary } from "./project-summary";
import { CaseStudyNavigator } from "./case-study-navigator";
import { Pager } from "./pager";

function Figure({ section }: { section: CaseSection }) {
  if (!section.figure) return null;
  const { kind, caption } = section.figure;

  const visual = {
    "multi-agent": (
      <div className="border border-line bg-surface p-4 sm:p-8">
        <MultiAgentDiagram />
      </div>
    ),
    "trace-replay": <TraceReplay />,
    "forecast-anatomy": <ForecastAnatomy />,
    "deuce-screens": <DeuceScreens />,
    "risk-timeline": <RiskTimeline />,
    "citation-stack": <CitationStack />,
  }[kind];

  return (
    <figure className="mx-auto mt-10 max-w-figure">
      <div className="overflow-hidden rounded-2xl">{visual}</div>
      <figcaption className="mx-auto mt-4 max-w-prose text-[15px] leading-relaxed text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export function CaseStudyArticle({ cs }: { cs: CaseStudy }) {
  const liveHref = cs.links.find((link) => link.label.toLowerCase().startsWith("live"))?.href;
  const githubHref = cs.links.find((link) => link.label === "GitHub")?.href;
  const companyHref = cs.links.find(
    (link) => link.href !== liveHref && link.href !== githubHref
  )?.href;
  const unavailableNote =
    !liveHref && !githubHref
      ? "Private client system · public website and source are unavailable"
      : undefined;

  const hasCover = FEATURED_PROJECTS.some(({ slug }) => slug === cs.slug);

  return (
    <article>
      <div className="border-b border-line bg-bg">
        <div className="mx-auto grid max-w-wrap items-center gap-8 px-5 pb-10 pt-6 sm:px-8 sm:pb-14 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_36%] lg:gap-12">
          <div>
            <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 font-display text-sm font-medium text-accent-text hover:underline">
              ← Selected projects
            </Link>
            <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.35rem,5.1vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.065em]">
              {cs.title}
            </h1>
            <p className="mt-5 max-w-[58ch] text-[19px] leading-snug text-muted sm:text-[21px]">{cs.subtitle}</p>
            <ProjectActions
              liveHref={liveHref}
              githubHref={githubHref}
              companyHref={companyHref}
              statusNote={cs.availabilityNote}
              unavailableNote={unavailableNote}
              className="mt-6"
            />
          </div>
          {hasCover ? (
            <Image src={`/images/projects/${cs.slug}.webp`} unoptimized priority alt="" width={883} height={438} className="aspect-[2/1] w-full rounded-2xl object-cover lg:aspect-[5/4]" />
          ) : (
            <div className="hidden aspect-[5/4] bg-[url('/images/terrain.png')] bg-[length:125%_auto] bg-center bg-no-repeat lg:block" aria-hidden />
          )}
        </div>
      </div>

      <div className="mx-auto max-w-wrap px-5 py-12 sm:px-8">
        <ProjectSummary summary={cs.summary} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[32%_minmax(0,1fr)]">
          <FactSheet cs={cs} />
          <CitedMetrics metrics={cs.metrics} />
        </div>
      </div>

      <div className="mx-auto max-w-wrap px-5 sm:px-8">
        <div className="xl:grid xl:grid-cols-[188px_minmax(0,1fr)] xl:gap-10">
          <CaseStudyNavigator sections={cs.sections.map(({ id, title }) => ({ id, title }))} />
          <div className="min-w-0">
            {cs.sections.map((section, i) => (
              <section
                id={section.id}
                key={section.id}
                className="scroll-mt-14 border-t border-line py-10 sm:py-14 xl:scroll-mt-3"
              >
                <div className="mx-auto max-w-prose">
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.11em] text-accent-text">
                    {String(i + 1).padStart(2, "0")} / {section.id}
                  </p>
                  <h2 className="mb-5 font-display text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.045em]">
                    {section.title}
                  </h2>
                  <div className="cs-prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{section.body}</ReactMarkdown>
                  </div>
                </div>
                <Figure section={section} />
              </section>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-wrap px-5 pb-16 sm:px-8">
        <div className="mb-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg text-muted">Ask about the methods, results or limitations of this project.</p>
          <AskProjectButton />
        </div>
        <Pager slug={cs.slug} />
      </div>
    </article>
  );
}
