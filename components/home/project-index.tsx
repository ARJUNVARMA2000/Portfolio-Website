import { PROJECT_CATALOG } from "@/content/project-catalog";
import { Section } from "@/components/section";
import { ProjectExplorer } from "@/components/home/project-explorer";

export function ProjectIndex() {
  return (
    <Section id="projects" label="All projects" className="border-y border-line bg-bg">
      <ProjectExplorer projects={PROJECT_CATALOG} />
    </Section>
  );
}
