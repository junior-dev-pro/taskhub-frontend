import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",   // Statik HTML/CSS/JS üretir — Node.js gereksiz
  trailingSlash: true, // Nginx uyumluluğu için
};

export default nextConfig;
