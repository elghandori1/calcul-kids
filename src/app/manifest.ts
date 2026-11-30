import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Calcul Kids",
    short_name: "Calcul Kids",
    description: "Fun mental math game for children – Jeu de calcul mental pour enfants",
    start_url: "/",
    display: "standalone",
    background_color: "#fff9ee",
    theme_color: "#36b9e6",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
