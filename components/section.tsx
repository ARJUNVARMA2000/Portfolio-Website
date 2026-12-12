import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function Section({ id, label, children, action, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className={className}>
      <div className={`mx-auto max-w-wrap px-5 pb-12 sm:px-8 sm:pb-16 ${id === "work" ? "pt-9 sm:pt-11" : "pt-12 sm:pt-16"}`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-1 sm:mb-8 sm:gap-x-3">
          <h2 id={id + "-title"} className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.055em]">
            {label}
          </h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
