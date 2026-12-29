import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Utkarsh Kant Khare — Senior React Native Engineer",
    short_name: "UKK Portfolio",
    description:
      "Senior React Native engineer building AI-powered mobile products at enterprise scale.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0b08",
    theme_color: "#0a0b08",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
