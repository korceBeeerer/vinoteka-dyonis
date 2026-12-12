import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statický web (HTML soubory ve složce out/) pro GitHub Pages - žádný server
  output: "export",
  // /kontakt -> out/kontakt/index.html, funguje na GitHub Pages i na běžném webhostingu
  trailingSlash: true,
  // Bez vlastní domény běží GitHub Pages na /<repozitář>/; workflow sem dosadí cestu
  // z actions/configure-pages (s vlastní doménou je prázdná)
  basePath: process.env.PAGES_BASE_PATH || "",
  images: {
    // Optimalizace obrázků potřebuje server, statický export ji nepodporuje
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
