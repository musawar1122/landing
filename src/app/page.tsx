'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    // Smooth scroll lock for the immersive landing
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const handlePlayClick = () => {
    setIsPlaying(true)
    // Reset after the pulse animation
    setTimeout(() => setIsPlaying(false), 600)
  }

  return (
    <main className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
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

      {/* Video background layer with poster fallback for fast loading */}
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="https://images.unsplash.com/photo-1534796636912-3b95b3ab5980?auto=format&fit=crop&w=1920&q=70"
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-1000 ${
          videoLoaded ? 'opacity-90' : 'opacity-0'
        }`}
      >
        <source
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
          type="video/mp4"
        />
      </video>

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
        <button
          type="button"
          aria-label="Live now"
          className="group relative flex items-center gap-2 rounded-full border border-red-500/40 bg-black/60 px-3 py-1.5 backdrop-blur-md transition-all duration-300 hover:border-red-400/80 hover:bg-black/80 sm:px-4 sm:py-2"
        >
          {/* Glowing red indicator */}
          <span className="relative flex h-2.5 w-2.5 items-center justify-center sm:h-3 sm:w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.8)] sm:h-2.5 sm:w-2.5" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs">
            Live
          </span>
          {/* Outer glow ring on hover */}
          <span className="pointer-events-none absolute inset-0 rounded-full bg-red-500/0 transition-all duration-300 group-hover:bg-red-500/10 group-hover:shadow-[0_0_20px_4px_rgba(239,68,68,0.4)]" />
        </button>
      </div>

      {/* ============ CENTERED HERO BUTTON ============ */}
      <div className="relative z-20 flex h-full w-full items-center justify-center px-6">
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Watch Full Video"
          className={`group relative flex flex-col items-center gap-4 transition-transform duration-300 ${
            isPlaying ? 'scale-95' : 'hover:scale-105'
          }`}
        >
          {/* Pulsing outer ring */}
          <span
            aria-hidden
            className="absolute -inset-6 rounded-full bg-white/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
          {/* Spinning conic glow */}
          <span
            aria-hidden
            className="absolute -inset-3 rounded-full opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(56,189,248,0.7), rgba(236,72,153,0.7), rgba(139,92,246,0.7), rgba(56,189,248,0.7))',
              animation: 'spin 4s linear infinite',
            }}
          />

          {/* Play icon circle */}
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:border-white/60 group-hover:bg-white/20 sm:h-24 sm:w-24 md:h-28 md:w-28">
            {/* Inner ring */}
            <span className="absolute inset-2 rounded-full border border-white/20 transition-all duration-300 group-hover:scale-90 group-hover:border-white/40" />
            {/* Play triangle */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-1 h-8 w-8 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9 md:h-10 md:w-10"
              aria-hidden
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>

          {/* Button label */}
          <span className="relative overflow-hidden rounded-full border border-white/20 bg-black/40 px-7 py-3 backdrop-blur-md transition-all duration-300 group-hover:border-white/40 group-hover:bg-black/60 sm:px-9 sm:py-3.5 md:px-10 md:py-4">
            {/* Shimmer sweep on hover */}
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative text-sm font-semibold uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-base md:text-lg">
              Watch Full Video
            </span>
          </span>
        </button>
      </div>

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
        html,
        body {
          background: #000;
        }
      `}</style>
    </main>
  )
}
