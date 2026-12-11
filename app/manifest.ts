import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LadyCreAItive — Rasane KORA",
    short_name: "LadyCreAItive",
    description: "Creative web & mobile developer and AI motion designer based in Cotonou, Benin.",
    start_url: "/",
    display: "standalone",
    background_color: "#140D0E",
    theme_color: "#140D0E",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
