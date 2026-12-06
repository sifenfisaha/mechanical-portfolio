import Link from "next/link";
import { tagSlug } from "../_data/projects";
import { capabilities } from "../_data/site";
import { ArrowLink } from "./arrow-link";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const grid =
  "mt-12 grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3";

/** Homepage "What I Do": six areas, each linking to /expertise. */
export function Capabilities() {
  const items = capabilities.home.map((item) => ({
    title: item.title,
    text: capabilities.items.find((c) => c.title === item.from)!.text,
  }));

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-24 md:px-10 md:pt-32"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow={capabilities.eyebrow}
          title={capabilities.title}
          body={capabilities.body}
        />
        <ArrowLink href="/expertise">Discover my expertise</ArrowLink>
      </Reveal>

      <Reveal className={grid}>
        {items.map((item, i) => (
          <Link
            key={item.title}
            href="/expertise"
            className="tile-swap group block h-full bg-panel p-7 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-8"
          >
            <p className="text-[13px] font-bold text-accent-text">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em]">
              {item.title}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              {item.text}
            </p>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}

/** Expertise page: all capability cards, each with its project filter tag. */
export function CapabilityCards() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-24 md:px-10 md:pt-32"
    >
      <Reveal>
        <SectionHeading
          eyebrow={capabilities.eyebrow}
          title={capabilities.title}
          body={capabilities.body}
        />
      </Reveal>

      <Reveal className={grid.replace("lg:grid-cols-3", "lg:grid-cols-5")}>
        {capabilities.items.map((item, i) => (
          <article
            key={item.title}
            className="tile-swap group flex h-full flex-col bg-panel p-7 sm:p-8 lg:p-6"
          >
            <p className="text-[13px] font-bold text-accent-text">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em]">
              {item.title}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              {item.text}
            </p>
            <Link
              href={`/projects#${tagSlug(item.tag)}`}
              className="mt-auto self-start pt-5 text-[12px] font-semibold text-accent-text hover:underline"
            >
              <span className="sr-only">{item.title}: </span>
              {item.tag} projects →
            </Link>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
