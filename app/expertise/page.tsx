import type { Metadata } from "next";
import Image from "next/image";
import sunexStudio from "@/public/images/sunex/sunex-lab-studio.webp";
import { CapabilityCards } from "../_components/capabilities";
import { CtaBand } from "../_components/cta-band";
import { PageHeader } from "../_components/page-header";
import { Reveal } from "../_components/reveal";
import { SectionHeading } from "../_components/section-heading";
import Link from "next/link";
import { ProficiencyMeter } from "../_components/proficiency-meter";
import { software, type Proficiency, type Software } from "../_data/site";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Mechanical design, 3D modeling, assembly design, animation, simulation, automation and robotics, and the CAD, simulation, automation and programming tools behind them.",
};

const levels: Proficiency[] = [
  "Proficient",
  "Working Knowledge",
  "Currently Learning",
];

function SoftwareCard({ item }: { item: Software }) {
  return (
    <article
      className={`card-hover relative flex h-full flex-col rounded-[10px] border bg-panel p-7 sm:p-8 ${
        item.core ? "border-accent/50" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h4 className="text-[22px] font-semibold tracking-[-0.015em] text-accent-text">
          {item.page ? (
            <Link
              href={`/expertise/${item.page.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </h4>
        {item.core && (
          <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-accent-ink">
            Core tools
          </span>
        )}
      </div>
      <div className="mt-3">
        <ProficiencyMeter level={item.proficiency} />
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-muted">{item.body}</p>
      {item.capabilities && (
        <>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Key capabilities
          </p>
          <ul className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
            {item.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 text-[13px] text-ink/85"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent"
                />
                {cap}
              </li>
            ))}
          </ul>
        </>
      )}
      {item.page && (
        <p className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-semibold text-accent-text">
          Certificates and work in {item.name}
          <span aria-hidden="true">→</span>
        </p>
      )}
    </article>
  );
}

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title={["Mechanical design to", "intelligent systems."]}
        body="The engineering areas I work in, and the tools I use to design, model, document, and explore mechanical and automated systems."
      />

      <section className="mx-auto max-w-[1200px] px-5 pt-10 md:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-[12px] border border-line bg-panel">
            <Image
              src={sunexStudio}
              alt="SUNEX LAB studio desk with a gearbox model in CAD on screen, and airliner, excavator and robotic arm models"
              placeholder="blur"
              preload
              sizes="(min-width: 1200px) 1120px, 100vw"
              className="aspect-[16/9] h-auto w-full object-cover md:aspect-[21/9]"
            />
          </div>
        </Reveal>
      </section>

      <CapabilityCards />

      <section
        id="software"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-24 md:px-10 md:pt-32"
      >
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionHeading
              eyebrow={software.eyebrow}
              title={software.title}
              body={software.body}
            />
          </div>
          <div className="rounded-[10px] border border-line bg-panel px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Proficiency key
            </p>
            <ul className="mt-3 space-y-2">
              {levels.map((level) => (
                <li key={level}>
                  <ProficiencyMeter level={level} />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {software.groups.map((group) => (
          <div key={group.title} className="mt-14">
            <Reveal className="border-t border-line pt-6">
              <h3 className="text-[20px] font-semibold tracking-[-0.015em]">
                {group.title}
              </h3>
              <p className="mt-1.5 text-[14px] text-muted">{group.intro}</p>
            </Reveal>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {group.items.map((item, i) => (
                <Reveal key={item.name} delay={(i % 2) * 100}>
                  <SoftwareCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}

      </section>

      <CtaBand />
    </>
  );
}
