import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CtaBand } from "../../_components/cta-band";
import { PhotoSlot } from "../../_components/photo-slot";
import { Reveal } from "../../_components/reveal";
import { StatusBadge } from "../../_components/project-card";
import { getProject, projectPages } from "../../_data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const cover = project.gallery[0];
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      images: [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt }],
    },
  };
}

function Block({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="border-t border-line pt-10">
      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
        <h2 className="flex items-baseline gap-3 text-[20px] font-semibold tracking-[-0.015em] sm:text-[22px]">
          <span className="text-[13px] font-bold text-accent-text">{number}</span>
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </Reveal>
  );
}

const prose = "text-[15px] leading-relaxed text-muted";

// Column classes per number of facts, so the row never leaves a gap.
const metaCols: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5 [&>*:last-child]:sm:max-lg:col-span-2",
};

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projectPages.indexOf(project);
  const count = projectPages.length;
  const previous = projectPages[(index - 1 + count) % count];
  const next = projectPages[(index + 1) % count];
  const [cover, ...gallery] = project.gallery;

  const meta = [
    { label: "Project type", value: project.type },
    ...(project.role ? [{ label: "Role", value: project.role }] : []),
    ...(project.institution
      ? [{ label: "Institution", value: project.institution }]
      : []),
    ...(project.period ? [{ label: "Period", value: project.period }] : []),
    ...(project.tools.length
      ? [{ label: "Software", value: project.tools.join(", ") }]
      : []),
  ];

  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-5 pt-12 md:px-10 md:pt-16">
        <Link
          href="/projects"
          className="swap-dark group inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-[13px] font-semibold"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M13 8H3M7 4L3 8l4 4" />
          </svg>
          All projects
        </Link>

        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent-text">
              {project.tags.join(" · ")}
            </p>
          </div>
          <h1 className="mt-4 max-w-[860px] text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[52px]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-muted">
            {project.highlight ?? project.summary}
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <figure className="overflow-hidden rounded-[12px] border border-line bg-panel">
            <PhotoSlot
              item={cover}
              priority
              play
              sizes="(min-width: 1200px) 1120px, 100vw"
              className="aspect-[16/9] max-h-[70vh] w-full"
            />
            <figcaption className="border-t border-line px-6 py-4 text-[12px] text-muted sm:px-8">
              {cover.title}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal>
          <dl
            className={`mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[10px] border border-line bg-line ${metaCols[meta.length] ?? metaCols[5]}`}
          >
            {meta.map((item) => (
              <div key={item.label} className="bg-panel px-6 py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-2 text-[14px] font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-14 px-5 pt-20 md:px-10 md:pt-24">
        {project.overview && (
          <Block number={num()} title="Overview">
            {project.overview.map((p) => (
              <p key={p} className={`${prose} mb-4 last:mb-0`}>
                {p}
              </p>
            ))}
          </Block>
        )}

        {project.problem && (
          <Block number={num()} title="Problem">
            <p className="text-[18px] font-medium leading-relaxed text-ink/90">
              {project.problem}
            </p>
          </Block>
        )}

        {project.contributions && (
          <Block number={num()} title="My role">
            {project.role && (
              <p className="mb-6 text-[15px] font-semibold">{project.role}</p>
            )}
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {project.contributionsLabel ?? "My contributions"}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[8px] border border-line bg-panel px-4 py-3 text-[13px] text-ink/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[6px] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.process && (
          <Block number={num()} title="Design process">
            <ol className="space-y-5">
              {project.process.map((step, i) => (
                <li key={step} className="flex gap-5">
                  <span className="w-8 shrink-0 text-[20px] font-semibold leading-tight tracking-tight text-ink/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className={prose}>{step}</p>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {project.details && (
          <Block number={num()} title="Engineering details">
            <div className="grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-2">
              {project.details.map((detail) => (
                <div key={detail.title} className="bg-panel p-6">
                  <h3 className="text-[15px] font-semibold tracking-tight">
                    {detail.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {detail.text}
                  </p>
                </div>
              ))}
            </div>
          </Block>
        )}

        {project.finalDesign && (
          <Block number={num()} title="Final design">
            <p className={prose}>{project.finalDesign}</p>
          </Block>
        )}

        {gallery.length > 0 && (
          <Block number={num()} title="Gallery">
            <div className="grid gap-4 sm:grid-cols-2">
              {gallery.map((item) => (
                <figure
                  key={item.title}
                  className="overflow-hidden rounded-[10px] border border-line bg-panel"
                >
                  <PhotoSlot
                    item={item}
                    play
                    sizes="(min-width: 768px) 420px, 100vw"
                    className="aspect-[4/3]"
                  />
                  <figcaption className="border-t border-line px-5 py-3 text-[12px] text-muted">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Block>
        )}

        {(project.results?.length || project.outcome) && (
          <Block number={num()} title="Analysis & outcome">
            {project.results && project.results.length > 0 && (
              <ul className="mb-8 grid gap-4 sm:grid-cols-2">
                {project.results.map((result) => (
                  <li
                    key={result.label}
                    className="rounded-[10px] border border-line bg-panel p-6"
                  >
                    <p className="text-[34px] font-semibold leading-none tracking-[-0.02em] text-accent-text">
                      {result.value}
                    </p>
                    <p className="mt-2 text-[13px] text-muted">{result.label}</p>
                  </li>
                ))}
              </ul>
            )}
            {project.outcome && (
              <ul className="space-y-3">
                {project.outcome.map((item) => (
                  <li key={item} className={`flex gap-3 ${prose}`}>
                    <span aria-hidden="true" className="text-accent-text">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </Block>
        )}
      </div>

      <nav
        aria-label="More projects"
        className="mx-auto grid max-w-[1200px] gap-4 px-5 pt-20 sm:grid-cols-2 md:px-10 md:pt-28"
      >
        {[
          { label: "Previous project", project: previous, back: true },
          { label: "Next project", project: next, back: false },
        ].map(({ label, project: target, back }) => (
          <Link
            key={label}
            href={`/projects/${target.slug}`}
            className={`group flex items-center justify-between gap-6 card-hover rounded-[10px] border border-line bg-panel px-6 py-7 sm:px-8 ${
              back ? "flex-row-reverse text-right" : ""
            }`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {label}
              </p>
              <p className="mt-2 text-[20px] font-semibold tracking-tight sm:text-[24px]">
                {target.title}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
            >
              <svg
                viewBox="0 0 16 16"
                className={`size-4 ${back ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        ))}
      </nav>

      <CtaBand />
    </>
  );
}
