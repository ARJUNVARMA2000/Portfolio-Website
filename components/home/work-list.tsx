import Link from "next/link";
import { FEATURED_PROJECTS } from "@/content/project-catalog";
import { Section } from "@/components/section";
import { Icon } from "@/components/icons";
import { EvidenceWorkbench } from "@/components/home/evidence-workbench";

export function WorkList() {
  return (
    <Section
      id="work"
      label="Selected projects"
      action={
        <Link href="/#projects" className="group inline-flex min-h-11 items-center gap-2 font-display text-[13px] font-medium text-accent-text sm:text-[15px]">
          <span>View all<span className="hidden sm:inline"> projects</span></span>
          <span className="transition-transform group-hover:translate-x-1"><Icon name="right" size={17} /></span>
        </Link>
      }
    >
      <EvidenceWorkbench studies={FEATURED_PROJECTS} />
    </Section>
  );
}
