import type { ReactNode } from "react";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";

/// Placeholder collage inside the phone mock. Real screenshots replace this
/// whole block once the store listing art exists — until then a CSS stand-in
/// beats a stretched screenshot or an empty box.
const TILES = [
  "from-[#3b3b45] to-[#1e1e24]",
  "from-[#4a4038] to-[#241d18]",
  "from-[#2f3b3a] to-[#161f1e]",
  "from-[#403346] to-[#1d1622]",
];

export default function Home() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-sm font-semibold tracking-tight">
          {LEGAL.appName}
        </span>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a className="hover:text-foreground" href="#features">
            Features
          </a>
          <a className="hover:text-foreground" href="#pro">
            Pro
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-12 pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
              Collages that look designed, not assembled.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Pick a template, drop in your photos, adjust the words.{" "}
              {LEGAL.appName} does the layout work so a post takes seconds
              instead of an evening.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {LEGAL.playStoreUrl ? (
                <a
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition hover:opacity-90"
                  href={LEGAL.playStoreUrl}
                >
                  Get it on Google Play
                </a>
              ) : (
                <span className="rounded-full border border-outline bg-surface px-6 py-3 text-sm font-medium text-muted">
                  Coming soon to Google Play
                </span>
              )}
              <span className="text-sm text-muted">
                Free to use · Pro unlocks the premium library
              </span>
            </div>
          </div>

          {/* Phone mock */}
          <div className="relative mx-auto w-full max-w-[300px]">
            <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgba(233,196,106,0.10),transparent_70%)]" />
            <div className="rounded-[2.25rem] border border-outline bg-surface p-3 shadow-2xl shadow-black/60">
              <div className="aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-background p-3">
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-3">
                  {TILES.map((tile, i) => (
                    <div
                      key={i}
                      className={`rounded-lg bg-gradient-to-br ${tile}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-t border-outline bg-surface/40 py-20"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 sm:grid-cols-3">
            <Feature title="Templates worth using">
              A growing library of layouts, frames and stickers — grids,
              polaroids and multi-panel carousels that stay aligned no matter
              which photos you drop in.
            </Feature>
            <Feature title="Your photos stay yours">
              Everything is composed on your phone. No account, no upload, no
              tracking — your pictures never touch a server of ours.
            </Feature>
            <Feature title="Export and go">
              Save straight to your gallery or hand the finished image to any
              app through the share sheet, at full resolution.
            </Feature>
          </div>
        </section>

        {/* Pro */}
        <section id="pro" className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="rounded-2xl border border-outline bg-surface p-8 sm:p-12">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              {LEGAL.appName} Pro
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Unlock the premium library.
            </h2>
            <ul className="mt-8 grid gap-4 text-muted sm:grid-cols-3">
              <li>Every premium template, frame and sticker</li>
              <li>The full font collection for your captions</li>
              <li>New premium releases as they arrive</li>
            </ul>
            <p className="mt-8 text-sm text-muted">
              Monthly or yearly, billed through Google Play. Cancel any time
              from the store — see the{" "}
              <Link className="underline underline-offset-2" href="/terms">
                Terms
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {LEGAL.publisher}
          </p>
          <nav className="flex flex-wrap gap-6">
            <Link className="hover:text-foreground" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="hover:text-foreground" href="/terms">
              Terms of Service
            </Link>
            <a
              className="hover:text-foreground"
              href={`mailto:${LEGAL.contactEmail}`}
            >
              Support
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}

function Feature({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{children}</p>
    </div>
  );
}
