import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";
import { SECURITY_HEADERS } from "./lib/securityHeaders";

const withAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Use a dedicated build directory (avoids Windows permission/lock issues on `.next`)
  // distDir: ".next16",

  // Enable gzip + brotli
  compress: true,

  // Cloudinary optimized loader
  images: {
    loader: "custom",
    loaderFile: "./cloudinary-loader.ts",
remotePatterns: [
    { protocol: 'https', hostname: 'res.cloudinary.com' },
    { protocol: 'https', hostname: 'assets.aceternity.com' },
    { protocol: 'https', hostname: '**' },
  ],
    formats: ["image/avif", "image/webp"],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  async headers() {
    const securityHeaderEntries = Object.entries(SECURITY_HEADERS).map(
      ([key, value]) => ({ key, value })
    );

    return [
      {
        source: "/:path*",
        headers: securityHeaderEntries,
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          ...securityHeaderEntries,
        ],
      },
    ];
  },

  // Build optimization
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react", "date-fns", "motion"],
  },

  // Webpack configuration
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },

  // swcMinify: true,

  // Required for production self-host deployment
  output: "standalone",
  
  // Improve production stability
  poweredByHeader: false,
  
  // Better error handling
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "octopus-app-hufvy.ondigitalocean.app",
          },
        ],
        destination: "https://cybrom.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.cybrom.com",
          },
        ],
        destination: "https://cybrom.com/:path*",
        permanent: true,
      },
    ];
  },


};

export default withAnalyzer(nextConfig);
