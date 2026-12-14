/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export to out/ for GitHub Pages (no server); deployed by CI.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
