'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isVisiting, setIsVisiting] = useState(false)

  useEffect(() => {
    // Reset any leftover scroll lock from previous sessions.
    document.body.style.overflow = ''
  }, [])

  // Both CTAs open the official HubVideo site in a new tab.
  const TARGET_URL = 'https://hubvideo.online/'

  const handlePlayClick = () => {
    setIsPlaying(true)
    setTimeout(() => setIsPlaying(false), 400)
  }

  const handleVisitClick = () => {
    setIsVisiting(true)
    setTimeout(() => setIsVisiting(false), 400)
  }

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
      {/* ============ BACKGROUND LAYER ============ */}
      {/* Animated aurora mesh (sits on top of the gradient base) */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(56,189,248,0.45), transparent 40%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.45), transparent 40%), radial-gradient(circle at 50% 90%, rgba(139,92,246,0.45), transparent 45%)',
          animation: 'aurora 18s ease-in-out infinite alternate',
        }}
      />

      {/* ============ DARK OVERLAY (subtle, ensures button legibility) ============ */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/70"
      />
      {/* Radial vignette to deepen edges and lift the center button */}
      <div
        aria-hidden
        className="absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.75) 100%)',
        }}
      />
      {/* Subtle film grain for premium feel */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* ============ LIVE BADGE (top-right, fixed) ============ */}
      <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
        <span
          role="status"
          aria-label="Live now indicator"
          className="group relative flex items-center gap-2 rounded-full border border-red-500/40 bg-black/60 px-3 py-1.5 backdrop-blur-md sm:px-4 sm:py-2"
        >
          {/* Glowing red indicator */}
          <span className="relative flex h-2.5 w-2.5 items-center justify-center sm:h-3 sm:w-3" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.8)] sm:h-2.5 sm:w-2.5" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs">
            Live
          </span>
        </span>
      </div>

      {/* ============ CENTERED HERO BUTTONS (appear fast) ============ */}
      <div className="relative z-20 flex h-screen w-full flex-col items-center justify-center gap-6 px-6 sm:gap-8">
        {/* Primary: Watch Full Video — keeps the play disc, appears instantly */}
        <a
          href={TARGET_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handlePlayClick}
          aria-label="Watch Full Video (opens in a new tab)"
          style={{ animation: 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both' }}
          className={`group relative flex flex-col items-center gap-3 transition-transform duration-200 sm:gap-4 ${
            isPlaying ? 'scale-95' : 'hover:scale-105'
          }`}
        >
          {/* Pulsing outer ring */}
          <span
            aria-hidden
            className="absolute -inset-6 rounded-full bg-white/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
          />
          {/* Spinning conic glow */}
          <span
            aria-hidden
            className="absolute -inset-3 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(56,189,248,0.7), rgba(236,72,153,0.7), rgba(139,92,246,0.7), rgba(56,189,248,0.7))',
              animation: 'spin 4s linear infinite',
            }}
          />

          {/* Play icon circle */}
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-200 group-hover:border-white/60 group-hover:bg-white/20 sm:h-20 sm:w-20 md:h-24 md:w-28">
            {/* Inner ring */}
            <span className="absolute inset-2 rounded-full border border-white/20 transition-all duration-200 group-hover:scale-90 group-hover:border-white/40" />
            {/* Play triangle */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-1 h-6 w-6 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8 md:h-10 md:w-10"
              aria-hidden
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>

          {/* Button label */}
          <span className="relative overflow-hidden rounded-full border border-white/20 bg-black/50 px-6 py-2.5 backdrop-blur-md transition-all duration-200 group-hover:border-white/40 group-hover:bg-black/70 sm:px-8 sm:py-3 md:px-10 md:py-3.5">
            {/* Shimmer sweep on hover */}
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full"
            />
            <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-sm md:text-base">
              Watch Full Video
            </span>
          </span>
        </a>

        {/* Secondary: Visit Our Website — ghost pill, appears right after */}
        <a
          href={TARGET_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleVisitClick}
          aria-label="Visit Our Website (opens in a new tab)"
          style={{ animation: 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.08s both' }}
          className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/25 bg-white/5 px-6 py-2.5 backdrop-blur-md transition-all duration-200 hover:border-white/50 hover:bg-white/15 sm:px-8 sm:py-3 md:px-9 md:py-3.5 ${
            isVisiting ? 'scale-95' : 'hover:scale-105'
          }`}
        >
          {/* Shimmer sweep on hover */}
          <span
            aria-hidden
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"
          />
          {/* Arrow icon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 sm:h-5 sm:w-5"
            aria-hidden
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
          <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-sm md:text-base">
            Visit Our Website
          </span>
        </a>
      </div>

      {/* ============ FOOTER (legal links) ============ */}
      <footer className="relative z-30 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <nav
          aria-label="Legal"
          className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-5 sm:flex-row sm:justify-between sm:px-8"
        >
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/50 sm:text-xs">
            © {new Date().getFullYear()} HubVideo
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            <li>
              <Link
                href="/privacy"
                className="text-white/70 transition-colors hover:text-white"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-white/70 transition-colors hover:text-white"
              >
                Terms
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-white/70 transition-colors hover:text-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </footer>

      {/* ============ KEYFRAME STYLES ============ */}
      <style jsx global>{`
        @keyframes aurora {
          0% {
            transform: scale(1) translate(0, 0);
            filter: hue-rotate(0deg);
          }
          50% {
            transform: scale(1.15) translate(-3%, 2%);
            filter: hue-rotate(20deg);
          }
          100% {
            transform: scale(1.05) translate(2%, -2%);
            filter: hue-rotate(-10deg);
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
        html,
        body {
          background: #000;
        }
        /* Visible keyboard focus states for accessibility */
        a:focus-visible,
        button:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 4px;
          border-radius: 9999px;
        }
      `}</style>
    </main>
  )
}
