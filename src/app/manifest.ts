import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NutriTrack",
    short_name: "NutriTrack",
    description: "AI-powered nutrition companion for calorie, diet, and hydration tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf3",
    theme_color: "#ff8f50",
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
