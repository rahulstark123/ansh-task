import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Task & Project Management`,
    short_name: SITE_NAME,
    description:
      "All-in-one task and project workspace for MSME teams by Rasim Labs.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#6366f1",
    icons: [
      {
        src: "/rasim-labs-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    scope: SITE_URL,
    id: SITE_URL,
  };
}
