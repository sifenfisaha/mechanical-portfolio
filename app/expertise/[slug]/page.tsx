import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "../../_components/cta-band";
import { PhotoSlot } from "../../_components/photo-slot";
import { ProficiencyMeter } from "../../_components/proficiency-meter";
import { ProjectCard } from "../../_components/project-card";
import { CertificateLink } from "../../_components/certificate-viewer";
import { Reveal } from "../../_components/reveal";
import { SectionHeading } from "../../_components/section-heading";
import { projectPages } from "../../_data/projects";
import { allCertificates, softwarePages } from "../../_data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return softwarePages().map((item) => ({ slug: item.page.slug }));
}

function getSoftware(slug: string) {
  return softwarePages().find((item) => item.page.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getSoftware(slug);
  if (!item) return {};
  return {
    title: `${item.name} · Expertise`,
    description: `${item.name}: capabilities, certifications and design work by Suhayl Hashim Mohammed.`,
  };
}

export default async function SoftwarePage({
  params,
}: PageProps<"/expertise/[slug]">) {
  const { slug } = await params;
  const item = getSoftware(slug);
  if (!item) notFound();

  // Everything below is derived from the site's own data, so it stays in step
  // as certificates, projects and gallery images are added.
  const certificates = allCertificates().filter((cert) =>
    cert.title.toLowerCase().includes(item.page.certificates),
  );
  // Gallery images captioned with the tool, e.g. "... (SolidWorks)".
  const marker = `(${item.name})`;
  const work = projectPages.flatMap((project) =>
    project.gallery
      .filter((g) => g.title.includes(marker))
      .map((g) => ({ ...g, project })),
  );
  const usedIn = projectPages.filter((project) =>
    project.tools.includes(item.name),
  );

  const stats = [
    { value: certificates.length, label: "Certifications" },
    { value: work.length, label: "Models shown" },
    { value: usedIn.length, label: "Projects" },
  ].filter((s) => s.value > 0);

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-5 pt-12 md:px-10 md:pt-16">
        <Link
          href="/expertise#software"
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
          All software
        </Link>

        <Reveal className="mt-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
            Software
            {item.core && (
              <span className="ml-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-accent-ink">
                Core tools
              </span>
            )}
          </p>
          <h1 className="mt-5 text-[44px] font-semibold leading-[1.05] tracking-[-0.025em] text-accent-text sm:text-[64px]">
            {item.name}
          </h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-muted">
            {item.body}
          </p>
          <div className="mt-6">
            <ProficiencyMeter level={item.proficiency} />
          </div>
        </Reveal>

        {stats.length > 0 && (
          <Reveal>
            <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="tile-swap bg-panel px-7 py-6">
                  <dd className="text-[40px] font-bold leading-none tracking-[-0.02em] text-accent-text">
                    {s.value}
                  </dd>
                  <dt className="mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </section>

      {item.capabilities && (
        <section className="mx-auto max-w-[1200px] px-5 pt-20 md:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Key capabilities"
              title={[`What I do in ${item.name}`]}
            />
            <ul className="mt-8 flex flex-wrap gap-2">
              {item.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="swap-chip rounded-full border border-line bg-panel px-4 py-2 text-[14px] font-medium text-ink/90"
                >
                  {cap}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {certificates.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 pt-20 md:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Achievements"
              title={[`${item.name} certifications`]}
            />
            <Link
              href="/education"
              className="swap-dark inline-flex items-center rounded-[6px] px-4 py-2.5 text-[13px] font-semibold"
            >
              All certificates on the Education page →
            </Link>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, i) => (
              <Reveal key={cert.title} delay={(i % 3) * 60}>
                <li className="card-hover flex h-full items-start gap-4 rounded-[10px] border border-line bg-panel p-5">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="card-title text-[15px] font-semibold leading-snug transition-colors">
                      {cert.title}
                    </p>
                    {(cert.issuer || cert.date) && (
                      <p className="mt-1 text-[12px] text-muted">
                        {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    {cert.href && (
                      <CertificateLink
                        href={cert.href}
                        title={cert.title}
                        className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-accent-text hover:underline"
                      >
                        View certificate
                        <span aria-hidden="true">→</span>
                      </CertificateLink>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {work.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 pt-20 md:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Design work"
              title={[`Models built in ${item.name}`]}
            />
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 60}>
                <Link
                  href={`/projects/${g.project.slug}`}
                  className="card-hover group block overflow-hidden rounded-[10px] border border-line bg-panel"
                >
                  <PhotoSlot
                    item={g}
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3]"
                  />
                  <div className="border-t border-line px-5 py-4">
                    <p className="card-title text-[14px] font-semibold transition-colors">
                      {g.title.replace(` ${marker}`, "")}
                    </p>
                    <p className="mt-1 text-[12px] text-muted">
                      {g.project.title}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {usedIn.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 pt-20 md:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Projects"
              title={[`Projects using ${item.name}`]}
            />
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usedIn.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 100}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
