import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "../_components/cta-band";
import { PageHeader } from "../_components/page-header";
import { Reveal } from "../_components/reveal";
import { experience } from "../_data/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Mechanical design experience at Top Water Ethiopia and SUNEX LAB, campus work with Gebeya, and automotive workshop experience at Tamrin Motors and Delil Garage.",
};

type Bullet = (typeof experience.items)[number]["areas"][number];

function Bullets({ items }: { items: Bullet[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((area) => {
        const label = typeof area === "string" ? area : area.label;
        return (
          <li
            key={label}
            className="flex items-start gap-3 rounded-[8px] border border-line bg-page/50 px-4 py-3 text-[13px] text-ink/90"
          >
            <span
              aria-hidden="true"
              className="mt-[6px] size-1.5 shrink-0 rounded-full bg-accent"
            />
            {typeof area === "string" ? (
              area
            ) : (
              <Link
                href={area.href}
                className="font-medium underline decoration-accent underline-offset-4 hover:text-accent-text"
              >
                {area.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow={experience.eyebrow}
        title={experience.title}
        body={experience.body}
      />

      <section className="mx-auto max-w-[1200px] px-5 pt-12 md:px-10">
        <ol className="relative space-y-4">
          {experience.items.map((item, i) => (
            <li key={item.organization}>
              <Reveal delay={i * 80}>
                <article className="grid gap-6 rounded-[12px] border border-line bg-panel p-7 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
                  <div>
                    <p className="inline-flex rounded-full bg-accent px-3 py-1 text-[12px] font-bold text-accent-ink">
                      {item.period}
                    </p>
                    <h2 className="mt-5 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[30px]">
                      {item.role}
                    </h2>
                    <p className="mt-2 text-[16px] font-medium text-accent-text">
                      {item.organization}
                    </p>
                  </div>

                  <div>
                    {/* Full list from tablet up; tucked away on phones. */}
                    <div className="hidden sm:block">
                      <Bullets items={item.areas} />
                    </div>
                    <details className="group sm:hidden">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-[8px] border border-line px-4 py-3 text-[13px] font-semibold [&::-webkit-details-marker]:hidden">
                        Key areas ({item.areas.length})
                        <span
                          aria-hidden="true"
                          className="transition-transform group-open:rotate-180"
                        >
                          ▾
                        </span>
                      </summary>
                      <div className="mt-3">
                        <Bullets items={item.areas} />
                      </div>
                    </details>
                    <p className="mt-6 border-l-2 border-accent pl-4 text-[14px] leading-relaxed text-ink/85">
                      {item.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
