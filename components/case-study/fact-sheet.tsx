import type { CaseStudy } from "@/content/case-studies";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div data-row className="flex flex-col gap-1 border-t border-line py-3 sm:flex-row sm:gap-0">
      <dt className="w-24 shrink-0 font-display text-sm font-medium text-muted">{label}</dt>
      <dd className="min-w-0 text-base leading-snug text-ink">{children}</dd>
    </div>
  );
}

export function FactSheet({ cs }: { cs: CaseStudy }) {
  return (
    <dl className="border-b border-line">
      <Row label="Organization">{cs.org}</Row>
      <Row label="Role">{cs.role}</Row>
      <Row label="Period">{cs.period}</Row>
      <Row label="Status">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-sm font-medium capitalize text-accent-text">
          {cs.status}
        </span>
      </Row>
      <Row label="Stack">{cs.tech.join(" · ")}</Row>
    </dl>
  );
}
