"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectCategory } from "@/content/projects";
import type { CatalogProject } from "@/content/project-catalog";
import { ProjectActions } from "@/components/project-actions";
import { Icon } from "@/components/icons";

type Filter = "All" | ProjectCategory;
type Indicator = { x: number; y: number; width: number; height: number };

const subscribeToHydration = () => () => {};
const clientHydrated = () => true;
const serverHydrated = () => false;

function searchableText(project: CatalogProject) {
  return [project.slug, project.title, project.year, project.category, project.description, project.oneLiner, project.contribution, ...project.tech]
    .join(" ")
    .toLocaleLowerCase();
}

export function ProjectExplorer({ projects }: { projects: CatalogProject[] }) {
  const enhanced = useSyncExternalStore(subscribeToHydration, clientHydrated, serverHydrated);
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const filtersRef = useRef<HTMLDivElement | null>(null);

  const filters = useMemo<Filter[]>(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects]
  );

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleProjects = useMemo(
    () =>
      !enhanced
        ? projects
        : projects.filter((project) => {
            const categoryMatch = activeFilter === "All" || project.category === activeFilter;
            const queryMatch = !normalizedQuery || searchableText(project).includes(normalizedQuery);
            return categoryMatch && queryMatch;
          }),
    [activeFilter, enhanced, normalizedQuery, projects]
  );

  useEffect(() => {
    if (!enhanced) return;
    const group = filtersRef.current;
    if (!group) return;

    const update = () => {
      const active = group.querySelector<HTMLElement>('[data-active-filter="true"]');
      if (!active) return;
      setIndicator({
        x: active.offsetLeft,
        y: active.offsetTop,
        width: active.offsetWidth,
        height: active.offsetHeight,
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(group);
    return () => observer.disconnect();
  }, [activeFilter, enhanced, filters]);

  const indicatorStyle = indicator
    ? ({
        width: indicator.width,
        height: indicator.height,
        transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
      } satisfies CSSProperties)
    : undefined;

  return (
    <div data-project-explorer>
      {enhanced && (
        <div className="mb-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="horizontal-scroll min-w-0 overflow-x-auto pb-1 sm:pb-0">
              <div
                ref={filtersRef}
                role="group"
                aria-label="Filter projects"
                className="relative flex w-max gap-1 p-1"
              >
                <span
                  aria-hidden
                  data-filter-indicator
                  style={indicatorStyle}
                  className={`pointer-events-none absolute left-0 top-0 rounded-full bg-ink transition-[transform,width,height,opacity] duration-300 ease-out ${indicator ? "opacity-100" : "opacity-0"}`}
                />
                {filters.map((filter) => {
                  const active = filter === activeFilter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      data-active-filter={active}
                      aria-pressed={active}
                      aria-controls="project-results"
                      onClick={() => setActiveFilter(filter)}
                      className={`relative z-10 min-h-11 whitespace-nowrap rounded-full px-4 py-2 font-display text-[13px] font-medium transition-colors ${active ? (indicator ? "text-bg" : "text-ink") : "text-muted hover:text-ink"}`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative shrink-0 lg:w-[235px]">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <span className="absolute left-4 top-3.5 text-muted"><Icon name="search" size={17} /></span>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-controls="project-results"
                placeholder="Search projects"
                className="min-h-11 w-full rounded-full border border-line bg-surface py-2 pl-11 pr-16 text-base text-ink placeholder:text-muted focus:border-accent [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear project search"
                  className="absolute inset-y-0 right-0 inline-flex min-w-11 items-center justify-center px-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted hover:text-ink"
                >
                  clear
                </button>
              ) : null}
            </div>
          </div>
          <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm text-muted">
            {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>
      )}

      <ul id="project-results" aria-label="All projects">
        {visibleProjects.map((project) => (
          <li
            key={project.slug}
            data-row
            data-project-slug={project.slug}
            className="grid grid-cols-1 gap-x-7 gap-y-2 border-t border-line py-6 last:border-b md:grid-cols-[minmax(0,26%)_minmax(0,1fr)] xl:grid-cols-[minmax(0,24%)_minmax(0,1fr)_312px]"
          >
            <div>
              <h3 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.035em]">{project.title}</h3>
              <p className="mt-1 text-sm text-muted"><span className="font-medium text-accent-text">{project.category}</span> · {project.year}</p>
            </div>
            <div>
              <p className="text-base leading-snug text-muted">{project.description}</p>
              {project.oneLiner !== project.description && (
                <details className="experience-detail mt-1">
                  <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-display text-[13px] font-medium text-accent-text">
                    Project details <span aria-hidden className="disclosure-icon text-lg">+</span>
                  </summary>
                  <p className="mb-2 text-base leading-relaxed text-muted">{project.oneLiner}</p>
                </details>
              )}
              {project.contribution && (
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink">{project.contribution}</p>
              )}
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {project.tech.join(" · ")}
              </p>
            </div>
            <ProjectActions
              liveHref={project.live}
              githubHref={project.repo}
              caseStudyHref={project.caseStudy}
              unavailableNote={project.unavailableNote}
              compact
              className="md:col-start-2 xl:col-start-auto xl:justify-self-end"
            />
          </li>
        ))}

        {enhanced && visibleProjects.length === 0 ? (
          <li className="border-y border-line py-10 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              No projects match this view.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setQuery("");
              }}
              className="u-line mt-3 min-h-11 px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink"
            >
              Reset filters
            </button>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
