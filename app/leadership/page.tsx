import type { Metadata } from "next";
import { CtaBand } from "../_components/cta-band";
import { PageHeader } from "../_components/page-header";
import { Reveal } from "../_components/reveal";
import { leadership } from "../_data/site";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Leadership and community work by Suhayl Hashim Mohammed: Hira Muslim Students Association, student council, an AI and computer literacy program for children, and ALX group leadership.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow={leadership.eyebrow}
        title={leadership.title}
        body={leadership.body}
      />

      <section className="mx-auto grid max-w-[1200px] gap-4 px-5 pt-12 md:grid-cols-2 md:px-10">
        {leadership.items.map((item, i) => (
          <Reveal key={item.organization} delay={(i % 2) * 100} className="h-full">
            <article className="card-hover flex h-full flex-col rounded-[12px] border border-line bg-panel p-7 sm:p-8">
              {item.period && (
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                  {item.period}
                </p>
              )}
              <h2
                className={`card-title text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] transition-colors ${
                  item.period ? "mt-3" : ""
                }`}
              >
                {item.role}
              </h2>
              <p className="mt-1.5 text-[14px] font-medium text-ink/75">
                {item.organization}
              </p>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                {item.description}
              </p>

              {item.stats.length > 0 && (
                <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-line bg-line">
                  {item.stats.map((stat) => (
                    <div key={stat.label} className="bg-page/60 px-3 py-4 text-center">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="block text-[22px] font-bold tracking-tight text-accent-text">
                          {stat.value}
                        </span>
                        <span className="mt-1 block text-[11px] text-muted">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul className="mt-6 space-y-2.5">
                {item.list.map((entry) => (
                  <li
                    key={entry}
                    className="flex items-start gap-3 text-[13px] text-ink/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[6px] size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {entry}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
