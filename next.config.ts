import type { NextConfig } from "next";

// Allow the site to be embedded in iframes from the preview host and same-origin.
// This is required for the in-product Preview Panel to render the page.
const PREVIEW_HOSTS = [
  "https://preview-chat-9c191349-78fa-476a-9f90-1ed265a0398f.space-z.ai",
  "https://space-z.ai",
];

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: blob: https:;
  media-src 'self';
  connect-src 'self';
  frame-ancestors 'self' ${PREVIEW_HOSTS.join(" ")};
  base-uri 'self';
  form-action 'self';
  object-src 'none';
`.replace(/\s+/g, " ").trim();

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: ContentSecurityPolicy,
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // Allow framing from same-origin and the preview host. This is intentionally
  // more permissive than DENY so the Preview Panel iframe can load the page,
  // while still blocking arbitrary third-party framing (clickjacking).
  {
    key: "X-Frame-Options",
    value: "ALLOW-FROM https://preview-chat-9c191349-78fa-476a-9f90-1ed265a0398f.space-z.ai",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
  compress: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // Legacy/placeholder domain safety — redirect any old domain hint to canonical
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
