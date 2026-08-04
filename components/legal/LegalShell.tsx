import type { ReactNode } from "react";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";

/// Shared frame for /privacy and /terms. Play links straight to these pages,
/// so for many people they are the first thing they see of the product — they
/// use the same darkroom palette as the landing page rather than looking like
/// a dumped text file.
///
/// Element styling lives here as child selectors instead of in each page: the
/// pages then read as plain prose, which is what they are.
export default function LegalShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12 sm:py-16">
        <header className="mb-10 border-b border-outline pb-8">
          <Link
            className="text-sm font-medium tracking-wide text-muted uppercase hover:text-foreground"
            href="/"
          >
            {LEGAL.appName}
          </Link>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted">
            Effective {LEGAL.effectiveDate}
          </p>
        </header>

        <div
          className={[
            "text-[15px] leading-7 text-foreground/80",
            "[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground",
            "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground",
            "[&_p]:my-4",
            "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
            "[&_code]:text-[13px] [&_code]:text-muted",
            "[&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-foreground",
          ].join(" ")}
        >
          {children}
        </div>
      </main>

      <footer className="border-t border-outline">
        <div className="mx-auto w-full max-w-3xl px-6 py-10 text-sm text-muted">
          <p>
            {LEGAL.publisher}
            {LEGAL.address ? ` · ${LEGAL.address}` : ""}
          </p>
          <p className="mt-1">
            Questions:{" "}
            <a
              className="underline underline-offset-2"
              href={`mailto:${LEGAL.contactEmail}`}
            >
              {LEGAL.contactEmail}
            </a>
          </p>
          <nav className="mt-4 flex gap-6">
            <Link className="hover:text-foreground" href="/">
              Home
            </Link>
            <Link className="hover:text-foreground" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="hover:text-foreground" href="/terms">
              Terms of Service
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
