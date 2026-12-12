import type { CaseStudySummary } from "@/content/case-studies";

export function ProjectSummary({ summary }: { summary: CaseStudySummary }) {
  const entries = [
    ["My contribution", summary.contribution],
    ["Key decision", summary.decision],
    ["Result", summary.result],
    ["Current limitation", summary.limitation],
  ];
  return (
    <dl data-case-summary className="mb-12 grid gap-x-12 gap-y-7 sm:grid-cols-2">
      {entries.map(([label, value]) => (
        <div key={label}>
          <dt className="font-display text-lg font-semibold tracking-[-0.03em]">{label}</dt>
          <dd className="mt-2 text-[17px] leading-snug text-muted">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
