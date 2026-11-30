import { proficiencyLevel, type Proficiency } from "../_data/site";

export function ProficiencyMeter({ level }: { level: Proficiency }) {
  const filled = proficiencyLevel[level];
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-1.5 w-5 rounded-full ${
              n <= filled ? "bg-accent" : "bg-ink/12"
            }`}
          />
        ))}
      </span>
      <span className="text-[12px] font-semibold text-ink/80">{level}</span>
    </div>
  );
}
