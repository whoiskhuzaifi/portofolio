import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.title,
    short_name: "Khuzaifi",
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#02040a",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/assets/unpam.jpeg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
