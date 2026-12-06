import Link from "next/link";
import type { Project } from "../_data/projects";
import { PhotoSlot } from "./photo-slot";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const live = status === "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
        live ? "bg-accent text-accent-ink" : "border border-line text-ink/75"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${live ? "bg-accent-ink" : "bg-ink/40"}`}
      />
      {status}
    </span>
  );
}

export function ProjectCard({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  const cover = project.gallery[0];
  const href = project.cardOnly ? undefined : `/projects/${project.slug}`;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-panel ${
        href ? "card-hover" : ""
      }`}
    >
      {cover ? (
        <PhotoSlot
          item={cover}
          sizes={large ? "(min-width: 1200px) 1100px, 100vw" : "(min-width: 768px) 560px, 100vw"}
          className={`aspect-[16/9] ${large ? "md:aspect-[21/9]" : ""}`}
        />
      ) : (
        project.specs && (
          <div className="relative flex aspect-[16/9] items-center bg-panel-2/60 px-6 sm:px-8">
            <div className="blueprint-grid pointer-events-none absolute inset-0" />
            <dl className="relative grid w-full grid-cols-2 gap-x-6 gap-y-4">
              {project.specs.map((spec) => (
                <div key={spec.label} className="border-l-2 border-accent pl-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-[14px] font-semibold leading-snug">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )
      )}
      <div className="flex flex-1 flex-col border-t border-line px-6 py-6 sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {project.tags.join(" · ")}
          </span>
        </div>
        <h3 className="card-title mt-4 text-[19px] font-semibold tracking-tight transition-colors">
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-2 max-w-[520px] text-[13px] leading-relaxed text-muted">
          {project.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <p className="text-[12px] text-muted">{project.type}</p>
          {href && (
            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-line px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink group-has-[:focus-visible]:border-accent group-has-[:focus-visible]:bg-accent group-has-[:focus-visible]:text-accent-ink">
              View Project
              <svg
                viewBox="0 0 16 16"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
