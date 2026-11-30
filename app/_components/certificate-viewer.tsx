"use client";

import { useRef, type ReactNode } from "react";

// A link that opens a certificate (PDF or image) in a dialog on the same
// page instead of a new tab. Without JavaScript it is still a plain link.
export function CertificateLink({
  href,
  title,
  className = "",
  children,
}: {
  href: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isPdf = href.toLowerCase().endsWith(".pdf");

  return (
    <>
      <a
        href={href}
        className={className}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          dialogRef.current?.showModal();
        }}
      >
        {children}
      </a>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClick={(event) => {
          // Clicking the dimmed backdrop closes the viewer.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto h-[min(88vh,900px)] w-[min(94vw,1100px)] max-w-none overflow-hidden rounded-[12px] border border-line bg-panel p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
            <p className="truncate text-[14px] font-semibold">{title}</p>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={href}
                download
                className="swap-dark rounded-[6px] px-3 py-1.5 text-[12px] font-semibold"
              >
                Download
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close certificate"
                className="swap-dark grid size-8 cursor-pointer place-items-center rounded-[6px]"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1 bg-page">
            {isPdf ? (
              <iframe
                src={`${href}#view=FitH`}
                title={title}
                loading="lazy"
                className="size-full"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={href}
                alt={title}
                loading="lazy"
                className="size-full object-contain p-4"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
