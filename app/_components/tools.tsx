import Link from "next/link";
import type { ReactNode } from "react";
import { toolStrip } from "../_data/site";

// A simple geometric mark per tool, so each one reads as its own logo in the
// ticker. These are generic shapes, not the vendors' trademarked logos.
const marks: Record<string, ReactNode> = {
  SolidWorks: <path d="M4 4h7l-3 6h8l-9 10 3-8H4z" />,
  "CATIA V5": <path d="M12 3l9 16H3z" />,
  "3DEXPERIENCE": (
    <path d="M12 2l9 5v10l-9 5-9-5V7zm0 3.3L6 8.6v6.8l6 3.3 6-3.3V8.6z" />
  ),
  "Fusion 360": (
    <g>
      <circle cx="8" cy="12" r="5" />
      <circle cx="16" cy="12" r="5" fillOpacity="0.55" />
    </g>
  ),
  AutoCAD: <path d="M3 12a9 9 0 0 1 18 0h-5a4 4 0 0 0-8 0z" />,
  "Siemens NX": <path d="M4 4h4l8 9V4h4v16h-4l-8-9v9H4z" />,
  ANSYS: <path d="M12 3l3 6 6 .8-4.5 4.3 1.1 6.4L12 17.4l-5.6 3.1 1.1-6.4L3 9.8 9 9z" />,
  Arduino: <path d="M4 20V4l8 8 8-8v16h-4v-7l-4 4-4-4v7z" />,
  "Siemens PLC": <rect x="4" y="4" width="16" height="16" rx="3" />,
  Python: (
    <path d="M11 3h3a3 3 0 0 1 3 3v4H9v1H5a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h5zm2 18h-3a3 3 0 0 1-3-3v-4h8v-1h4a2 2 0 0 1 2 2v1a3 3 0 0 1-3 3h-5z" />
  ),
  "C/C++": (
    <path d="M10 5a7 7 0 1 0 0 14v-4a3 3 0 1 1 0-6zm6 3h2v2h2v2h-2v2h-2v-2h-2v-2h2z" />
  ),
};

function Item({ name, href, hidden }: { name: string; href?: string; hidden?: boolean }) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-accent text-accent-ink"
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
          {marks[name] ?? <circle cx="12" cy="12" r="7" />}
        </svg>
      </span>
      <span className="text-[17px] font-bold tracking-tight">{name}</span>
    </>
  );

  return (
    <li className="flex shrink-0 items-center gap-6 pr-6">
      {href ? (
        <Link
          href={href}
          tabIndex={hidden ? -1 : undefined}
          className="flex items-center gap-3 text-ink transition-colors hover:text-accent-text"
        >
          {content}
        </Link>
      ) : (
        <span className="flex items-center gap-3 text-ink/85">{content}</span>
      )}
      <span aria-hidden="true" className="text-[14px] text-accent-text">
        ✦
      </span>
    </li>
  );
}

// Tool ticker: two copies of the list slide left in a loop and pause on hover.
// On small screens and with reduced motion the list sits still and wraps.
export function Tools() {
  return (
    <section
      aria-labelledby="tools-label"
      className="mx-auto max-w-[1200px] px-5 pt-10 md:px-10"
    >
      <p
        id="tools-label"
        className="text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-muted"
      >
        Tools I design with
      </p>
      <div className="marquee marquee-fade mt-4 overflow-hidden border-y border-line py-7">
        <div className="marquee-track flex w-max">
          <ul className="flex">
            {toolStrip.map((tool) => (
              <Item key={tool.name} {...tool} />
            ))}
          </ul>
          <ul className="marquee-dup flex" aria-hidden="true">
            {toolStrip.map((tool) => (
              <Item key={tool.name} {...tool} hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
