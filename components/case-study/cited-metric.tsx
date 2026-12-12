import type { Metric } from "@/content/case-studies";
import { MetricEvidence } from "./metric-evidence";

/** Values and qualifiers remain readable together, including without motion or JS. */
export function CitedMetrics({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} data-card className="min-w-0 bg-bg p-5">
          <p data-value className="font-display text-[clamp(1.6rem,2.5vw,2.2rem)] font-semibold tracking-[-0.05em] [overflow-wrap:anywhere] leading-tight text-accent-text">{metric.value}</p>
          <p className="mb-3 mt-2 text-base font-semibold leading-snug">{metric.label}</p>
          <MetricEvidence metric={metric} />
        </div>
      ))}
    </div>
  );
}
