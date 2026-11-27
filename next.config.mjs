const isProduction = process.env.NODE_ENV === "production";
const basePath = isProduction ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  // Keep production builds separate so local previews can stay running.
  distDir: isProduction ? ".next" : ".next-dev",
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
