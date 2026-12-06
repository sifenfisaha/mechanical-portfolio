"use client";

import { useSyncExternalStore } from "react";
import { ProjectCard } from "../_components/project-card";
import { projectTags, tagSlug, type Project } from "../_data/projects";

const filters = ["All", ...projectTags];

function fromHash(hash: string) {
  const slug = decodeURIComponent(hash.replace(/^#/, ""));
  return filters.find((f) => f !== "All" && tagSlug(f) === slug) ?? "All";
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  // The filter lives in the URL hash (e.g. /projects#hydraulics), so it can
  // be linked to from other pages and shared.
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  const active = fromHash(hash);

  const choose = (filter: string) => {
    const url = filter === "All" ? window.location.pathname : `#${tagSlug(filter)}`;
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const matches = (project: Project, filter: string) =>
    filter === "All" || project.tags.includes(filter as Project["tags"][number]);
  const visible = projects.filter((project) => matches(project, active));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const count = projects.filter((p) => matches(p, filter)).length;
          const selected = filter === active;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => choose(filter)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                selected ? "swap-yellow" : "swap-dark text-ink/70"
              }`}
            >
              {filter}
              <span className={selected ? "ml-1.5 text-accent-ink/60" : "ml-1.5 text-muted"}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-[13px] text-muted" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
