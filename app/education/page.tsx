import type { Metadata } from "next";
import { CertificateLink } from "../_components/certificate-viewer";
import { CtaBand } from "../_components/cta-band";
import { PageHeader } from "../_components/page-header";
import { Reveal } from "../_components/reveal";
import { education } from "../_data/site";

export const metadata: Metadata = {
  title: "Education and Certifications",
  description:
    "Mechanical engineering studies at Adama Science and Technology University and certifications including Certified SOLIDWORKS Professional (CSWP), CSWA and SOLIDWORKS Simulation Associate.",
};

const total =
  education.moreGroups.reduce((sum, group) => sum + group.items.length, 0);

export default function EducationPage() {
  const { degree } = education;

  return (
    <>
      <PageHeader
        eyebrow={education.eyebrow}
        title={education.title}
        body="Mechanical engineering studies, professional certifications, and the areas I am learning now."
      />

      <section className="mx-auto max-w-[1200px] px-5 pt-12 md:px-10">
        <Reveal>
          <article className="relative overflow-hidden rounded-[12px] border border-line bg-panel p-7 sm:p-10">
            <div className="blueprint-grid pointer-events-none absolute inset-0" />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Education
              </p>
              <h2 className="mt-4 text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] sm:text-[30px]">
                {degree.title}
              </h2>
              <p className="mt-3 text-[15px] font-medium text-ink/85">
                {degree.institution}
              </p>
              <p className="mt-1 text-[14px] text-muted">{degree.location}</p>
              <p className="mt-6 inline-flex rounded-full border border-accent px-3 py-1 text-[12px] font-semibold text-accent-text">
                {degree.status}
                {degree.expected && ` · Expected ${degree.expected}`}
              </p>
            </div>
          </article>
        </Reveal>
      </section>

      <section
        id="certificates"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-16 md:px-10"
      >
        <Reveal>
          <h2 className="text-[22px] font-semibold tracking-[-0.015em]">
            Featured certificates
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {education.certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 2) * 80} className="h-full">
              <article className="card-hover flex h-full gap-5 rounded-[12px] border border-line bg-panel p-7">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"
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
                <div>
                  <h3 className="card-title text-[17px] font-semibold tracking-tight transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-muted">
                    {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                  </p>
                  {cert.href && (
                    <CertificateLink
                      href={cert.href}
                      title={cert.title}
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-text hover:underline"
                    >
                      View certificate
                      <span className="sr-only">: {cert.title}</span>
                      <span aria-hidden="true">→</span>
                    </CertificateLink>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <details className="group relative overflow-hidden rounded-[12px] border-2 border-accent/60 bg-panel transition-colors open:border-line hover:border-accent">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent" />
            <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr] items-center gap-x-5 gap-y-5 p-6 sm:grid-cols-[auto_1fr_auto] sm:p-7 sm:px-10 [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-[10px] bg-accent text-[20px] font-bold text-accent-ink"
              >
                +{total}
              </span>
              <span className="min-w-0">
                <span className="block text-[18px] font-semibold tracking-tight sm:text-[20px]">
                  View all certificates
                  <span className="sr-only"> ({total} more)</span>
                </span>
                <span className="mt-1 block text-[13px] text-muted">
                  {education.moreGroups
                    .map((group) => group.issuer)
                    .filter((issuer) => issuer !== "Other")
                    .join(" · ")}
                  {" "}and more
                </span>
              </span>
              <span className="col-span-2 inline-flex items-center justify-center gap-2 rounded-[6px] bg-accent px-4 sm:col-span-1 py-2.5 text-[13px] font-semibold text-accent-ink transition-transform group-hover:translate-y-[-1px]">
                <span className="group-open:hidden">Show all</span>
                <span className="hidden group-open:inline">Hide</span>
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </span>
            </summary>
            <div className="gap-14 border-t border-line p-7 sm:px-10 md:columns-2">
              {education.moreGroups.map((group) => (
                <div key={group.issuer} className="mb-10 break-inside-avoid last:mb-0">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {group.issuer}
                  </h3>
                  <ul className="mt-3">
                    {group.items.map((cert) => {
                      const label = (
                        <span>
                          <span className="block text-[14px] font-medium group-hover/cert:text-accent-text">
                            {cert.title}
                          </span>
                          {cert.date && (
                            <span className="mt-1 block text-[12px] text-muted">
                              {cert.date}
                            </span>
                          )}
                        </span>
                      );
                      return (
                        <li key={cert.title} className="border-t border-line">
                          {cert.href ? (
                            <CertificateLink
                              href={cert.href}
                              title={cert.title}
                              className="group/cert flex items-start justify-between gap-4 py-3.5"
                            >
                              {label}
                              <span
                                aria-hidden="true"
                                className="shrink-0 text-[13px] font-semibold text-accent-text"
                              >
                                →
                              </span>
                            </CertificateLink>
                          ) : (
                            <div className="py-3.5">{label}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </Reveal>

        <Reveal className="mt-4">
          <div className="rounded-[12px] border border-line bg-panel p-7 sm:p-10">
            <h2 className="text-[18px] font-semibold tracking-tight">
              Current learning
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {education.currentLearning.map((item) => (
                <li
                  key={item}
                  className="swap-chip rounded-full border border-line px-3.5 py-2 text-[13px] text-ink/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
