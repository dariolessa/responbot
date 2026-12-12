import type { NextConfig } from "next"

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
]

const nextConfig: NextConfig = {
  experimental: {
    // Habilita forbidden() para responder 403 cuando el rol no alcanza.
    authInterrupts: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Landings viejas por rubro (PR #22): se mudan a las de intención, con 301 para que Google transfiera la señal.
    return [
      { source: "/barberias", destination: "/software-para-barberias", statusCode: 301 },
      { source: "/peluquerias", destination: "/software-para-peluquerias", statusCode: 301 },
      { source: "/estetica", destination: "/software-para-salon-de-belleza-y-unas", statusCode: 301 },
    ]
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // El service worker siempre se revisa contra el servidor, para que las actualizaciones lleguen.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ]
  },
}

export default nextConfig
