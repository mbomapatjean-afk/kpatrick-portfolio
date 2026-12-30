
import type { NextConfig } from "next";

// Autoriser eval() uniquement en environnement de développement.
// React en a besoin pour certaines fonctionnalités de débogage.
const isDev = process.env.NODE_ENV === "development";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",

      // unsafe-eval est autorisé uniquement en développement.
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,

      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "media-src 'self'",
      "connect-src 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Autoriser l’origine utilisée par le navigateur en développement (WSL/Docker).
  allowedDevOrigins: ["172.27.64.1"],
  poweredByHeader: false,
  reactStrictMode: true,

  async headers() {
    const headers = [...securityHeaders];

    // HSTS uniquement sur les déploiements Vercel HTTPS.
    if (process.env.VERCEL === "1") {
      headers.push({
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains",
      });
    }

    return [
      {
        source: "/:path*",
        headers,
      },
    ];
  },
};

export default nextConfig;
