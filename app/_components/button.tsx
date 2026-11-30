import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  // Yellow turns black on hover; outlined and solid turn yellow.
  primary: "swap-yellow focus-visible:outline-accent",
  secondary: "swap-dark focus-visible:outline-accent",
  solid:
    "border border-ink bg-ink text-page hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-accent",
};

export function Button({
  href,
  children,
  variant = "primary",
  download,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  download?: boolean;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-[6px] px-5 py-2.5 text-[13px] font-semibold transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 ${styles[variant]} ${className}`;

  // Files in /public (like the CV) are plain links, not app routes.
  if (download) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
