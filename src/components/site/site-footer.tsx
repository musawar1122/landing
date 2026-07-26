import Link from "next/link";

const SITE_URL = "https://hubvideo.online";

/**
 * Sticky site footer with legal navigation.
 * Matches the landing page's dark, glassmorphism aesthetic.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 sm:px-8 md:py-12">
        {/* Brand row */}
        <div className="flex flex-col items-center gap-2 text-center">
          <Link
            href="/"
            className="text-lg font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-sky-300"
          >
            HubVideo
          </Link>
          <p className="max-w-md text-sm text-white/60">
            Discover trending, viral, and unforgettable video clips in stunning HD.
          </p>
        </div>

        {/* Legal nav row */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm"
        >
          <Link
            href="/privacy"
            className="text-white/70 transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-white/70 transition-colors hover:text-white"
          >
            Terms of Service
          </Link>
          <Link
            href="/contact"
            className="text-white/70 transition-colors hover:text-white"
          >
            Contact
          </Link>
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 transition-colors hover:text-white"
          >
            Watch Full Video ↗
          </a>
        </nav>

        {/* Divider */}
        <div className="h-px w-full max-w-md bg-white/10" />

        {/* Copyright */}
        <p className="text-center text-xs text-white/50">
          © {year} HubVideo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
