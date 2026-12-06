import Link from "next/link";
import { footerLinks, site } from "../_data/site";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-panel md:mt-32">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-muted">
              {site.disciplines}
            </p>
            <p className="mt-3 text-[14px] font-semibold text-accent-text">
              {site.tagline}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block text-[13px] font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
            >
              {site.email}
            </a>
            {site.phone && (
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="mt-2 block text-[13px] font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
              >
                {site.phone}
              </a>
            )}
            <p className="mt-4 max-w-[300px] text-[12px] leading-relaxed text-muted">
              {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="text-[14px] font-semibold">{column.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="text-[13px] text-muted transition-colors hover:text-accent-text"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          {...(link.href.startsWith("http") && {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          })}
                          className="text-[13px] text-muted transition-colors hover:text-accent-text"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid items-center gap-4 border-t border-line pt-6 md:grid-cols-[1fr_auto_1fr]">
          <p className="text-[12px] text-muted">
            © {year} {site.brand}. All Rights Reserved.
          </p>
          <p className="text-[11px] text-muted md:text-center">
            Made with passion by{" "}
            <a
              href="https://nezira.work"
              target="_blank"
              rel="noopener"
              className="font-semibold text-ink/80 underline decoration-line underline-offset-2 transition-colors hover:text-accent-text hover:decoration-accent"
            >
              nezira.work
            </a>
          </p>
          <div className="md:justify-self-end">
            <SocialLinks />
          </div>
        </div>

      </div>
    </footer>
  );
}
