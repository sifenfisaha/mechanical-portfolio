import { stats } from "../_data/site";

// The three headline figures. They come from one list so every page shows
// the same numbers.
export function Stats() {
  return (
    <section
      aria-label="At a glance"
      className="mx-auto max-w-[1200px] px-5 md:px-10"
    >
      <dl className="grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-panel px-6 py-6 sm:px-8">
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-[32px] font-bold leading-none tracking-[-0.02em] text-accent-text sm:text-[38px]">
                {stat.value}
              </span>
              <span className="mt-2 block text-[13px] text-muted">
                {stat.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
