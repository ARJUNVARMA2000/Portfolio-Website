"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { useState } from "react";
import { TRACE_RUNS } from "@/content/traces";
import { Section } from "@/components/section";
import { AirbnbTraceInspector } from "./workbench/airbnb-trace-inspector";

const RUN_LABELS: Record<string, string> = {
  superhost: "Superhost reviews",
  brooklyn: "Brooklyn prices",
  unionsq: "Union Square rooms",
};

export function RecordedWalkthrough() {
  const [selected, setSelected] = useState(TRACE_RUNS[0].id);
  const run = TRACE_RUNS.find((candidate) => candidate.id === selected) ?? TRACE_RUNS[0];
  const answer = run.steps.find((step) => step.final)?.text;

  return (
    <Section id="walkthrough" label="Inside an agent run" action={
      <Link href="/work/airbnb-data-analyst-agent#trace" className="inline-flex min-h-11 items-center gap-2 font-display text-sm font-medium text-accent-text">
        Full case study <Icon name="right" size={16} />
      </Link>
    }>
      <div className="grid items-start gap-x-10 gap-y-5 md:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)]">
        <div>
          <p className="max-w-[50ch] text-lg leading-snug text-muted">
            Explore three questions about New York Airbnb listings. Each recording shows the SQL the agent ran, what failed and how it checked the answer.
          </p>
          <div role="group" aria-label="Recorded examples" className="mt-5 flex flex-wrap gap-2 md:flex-col md:items-start">
            {TRACE_RUNS.map((candidate) => (
              <button key={candidate.id} type="button" aria-pressed={candidate.id === selected} onClick={() => setSelected(candidate.id)}
                className="min-h-11 rounded-full border border-line px-4 font-display text-[13px] font-medium text-ink transition-colors hover:border-accent aria-pressed:border-accent-text aria-pressed:bg-accent-text aria-pressed:text-white">
                {RUN_LABELS[candidate.id]}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl bg-term text-term-fg">
          <div aria-live="polite" aria-atomic="true" className="p-5 sm:p-8">
            <p className="font-mono text-[11px] text-term-muted">Recorded NYC listings example</p>
            <h3 className="mt-3 max-w-[34ch] font-display text-[1.6rem] font-medium leading-tight tracking-[-0.04em] sm:text-[2rem]">{run.question}</h3>
            <div className="mt-5 border-l-2 border-accent pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-term">Answer from this run</p>
              <p className="mt-2 max-w-[75ch] text-[17px] leading-relaxed" data-recorded-answer>{answer}</p>
            </div>
            <p className="mt-5 font-mono text-[11px] text-term-muted">{(run.totalLatencyMs / 1000).toFixed(1)}s · ${run.costUsd.toFixed(3)} · {run.steps.length} steps</p>
          </div>
          <details key={run.id} className="project-disclosure border-t border-term-line">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between px-5 py-3 text-sm sm:px-8">
              Inspect the recorded steps <span aria-hidden className="disclosure-icon font-mono text-accent-term">+</span>
            </summary>
            <AirbnbTraceInspector steps={run.steps} />
          </details>
        </div>
      </div>
    </Section>
  );
}
