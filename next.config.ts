import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Pragmatic Content-Security-Policy. 'unsafe-inline' is required for styles
// (Tailwind/framer-motion inject inline styles) and Next's inline bootstrap
// scripts. 'unsafe-eval' is required in development only — React uses eval()
// for dev tooling (e.g. callstack reconstruction); it is never used in production.
const csp = [
  "default-src 'self'",
  "img-src 'self' data: blob:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "connect-src 'self' https://*.supabase.co",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/jobs", destination: "/services", permanent: true },
      { source: "/jobs/:path*", destination: "/services", permanent: true },
      { source: "/candidates", destination: "/", permanent: true },
      { source: "/candidates/:path*", destination: "/", permanent: true },
      { source: "/employers", destination: "/services", permanent: true },
      { source: "/employers/:path*", destination: "/services", permanent: true },
      { source: "/apply", destination: "/contact", permanent: true },
      { source: "/apply/:path*", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
