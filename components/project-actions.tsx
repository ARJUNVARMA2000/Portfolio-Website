import Link from "next/link";
import { Icon } from "./icons";

type ProjectActionsProps = {
  liveHref?: string;
  githubHref?: string;
  caseStudyHref?: string;
  companyHref?: string;
  statusNote?: string;
  unavailableNote?: string;
  compact?: boolean;
  linkCover?: boolean;
  className?: string;
};

const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export function ProjectActions({
  liveHref,
  githubHref,
  caseStudyHref,
  companyHref,
  statusNote,
  unavailableNote,
  compact = false,
  linkCover = false,
  className = "",
}: ProjectActionsProps) {
  const size = compact ? "text-[13px]" : "text-sm";
  const base = `${size} inline-flex min-h-11 items-center justify-center gap-1.5 font-display font-medium no-underline transition-colors`;
  const secondary = `${base} text-ink hover:text-accent-text`;
  const primary = `${base} rounded-full bg-accent-text px-4 text-white hover:bg-ink`;

  return (
    <div className={className} data-project-actions>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {liveHref && (
          <a href={liveHref} {...externalLinkProps} data-cover-link={linkCover && !caseStudyHref || undefined} className={compact ? `${base} text-accent-text hover:text-ink` : primary}>
            Live website <Icon name="upRight" size={14} />
          </a>
        )}
        {githubHref && (
          <a href={githubHref} {...externalLinkProps} className={secondary}>
            GitHub <Icon name="upRight" size={14} />
          </a>
        )}
        {caseStudyHref && (
          <Link href={caseStudyHref} data-cover-link={linkCover || undefined} className={liveHref ? secondary : `${base} text-accent-text hover:text-ink`}>
            Case study <Icon name="right" size={15} />
          </Link>
        )}
        {companyHref && (
          <a href={companyHref} {...externalLinkProps} className={secondary}>
            Company website <Icon name="upRight" size={14} />
          </a>
        )}
      </div>
      {statusNote && <p className="mt-3 text-sm text-muted">{statusNote}</p>}
      {unavailableNote && <p className="mt-3 text-sm text-muted">{unavailableNote}</p>}
    </div>
  );
}
