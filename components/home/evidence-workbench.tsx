import Image from "next/image";
import Link from "next/link";
import type { CatalogProject } from "@/content/project-catalog";
import { TRACE_RUNS } from "@/content/traces";
import { DeuceSignalInspector } from "@/components/home/workbench/deuce-signal-inspector";
import { AirbnbTraceInspector } from "@/components/home/workbench/airbnb-trace-inspector";
import { BtcIndexWindow } from "@/components/home/workbench/btc-index-window";
import { ClaimReadyHandoffInspector } from "@/components/home/workbench/claimready-handoff-inspector";
import { ProjectActions } from "@/components/project-actions";
import { ProjectPreview } from "./project-preview";
import { MetricEvidence } from "@/components/case-study/metric-evidence";

function Instrument({ slug }: { slug: string }) {
  if (slug === "deuce-tennis-forecast") return <DeuceSignalInspector />;
  if (slug === "airbnb-data-analyst-agent") return <AirbnbTraceInspector steps={TRACE_RUNS[0].steps} />;
  if (slug === "claimready") return <ClaimReadyHandoffInspector />;
  if (slug === "btc-early-detection") return <BtcIndexWindow />;
  return null;
}

export function EvidenceWorkbench({ studies }: { studies: CatalogProject[] }) {
  return (
    <ol className="grid items-start gap-x-7 gap-y-10 md:grid-cols-2">
      {studies.map((study) => (
        <li key={study.slug} className="min-w-0">
          <article className="project-card relative isolate" data-project={study.slug}>
            <figure aria-label={study.title + " preview"} className="aspect-[2/1] overflow-hidden rounded-2xl bg-bg">
              <Image
                src={`/images/projects/${study.slug}.webp`}
                alt=""
                width={883}
                height={438}
                unoptimized
                className="size-full object-cover transition-transform duration-500 motion-reduce:transform-none"
              />
            </figure>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted">
              <span className="font-display text-[13px] font-medium text-accent-text">{study.category}</span>
              <span aria-hidden className="h-3 w-px bg-slate-300" />
              {study.contribution}
            </div>
            <h3 className="mt-2 font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-semibold leading-tight tracking-[-0.045em]">{study.title}</h3>
            <p className="mt-2 max-w-[56ch] text-[17px] leading-snug text-muted">{study.description}</p>
            <ProjectActions liveHref={study.live} githubHref={study.repo} caseStudyHref={study.caseStudy} compact linkCover className="mt-2" />
            {study.statusNote && <p className="mb-3 text-[14px] text-muted">{study.statusNote}</p>}
            {study.unavailableNote && <p className="mb-3 text-[14px] text-muted">{study.unavailableNote}</p>}
            <details className="project-disclosure mt-1 border-y border-line">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 font-display text-sm font-medium text-ink hover:text-accent-text">
                Evidence &amp; design <span aria-hidden className="disclosure-icon text-xl font-normal text-accent-text">+</span>
              </summary>
              <div className="overflow-hidden rounded-xl bg-bg">
                <div data-project-preview><ProjectPreview slug={study.slug} /></div>
                <div className="min-w-0 border-t border-line px-5 pb-5 pt-4 sm:px-6">
                  {study.summary && <p className="mb-4 text-sm leading-relaxed text-muted">{study.summary.result}</p>}
                  <dl className="space-y-4">
                    {study.metrics?.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-sm font-medium"><span className="font-mono text-accent-text">{metric.value}</span> {metric.label}</dt>
                        <dd className="mt-1"><MetricEvidence metric={metric} /></dd>
                      </div>
                    ))}
                  </dl>
                  {study.summary && <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted"><strong className="font-medium text-ink">Scope. </strong>{study.summary.limitation}</p>}
                  {study.slug === "airbnb-data-analyst-agent" && <Link href="/work/airbnb-data-analyst-agent#trace" className="u-line mt-3 inline-flex min-h-11 items-center text-xs text-accent-text">Full recorded trace →</Link>}
                </div>
                <div className="min-w-0 border-t border-line"><Instrument slug={study.slug} /></div>
              </div>
            </details>
          </article>
        </li>
      ))}
    </ol>
  );
}
