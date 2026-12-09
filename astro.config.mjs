import { defineConfig } from "astro/config";

// Static build for GitHub Pages project site: mkokes.github.io/oas-website-demo
export default defineConfig({
  site: "https://mkokes.github.io",
  base: "/oas-website-demo",
  trailingSlash: "ignore",
  build: {
    inlineStylesheets: "auto",
  },
  image: {
    // keeps sharp from emitting oversized sources
    service: { entrypoint: "astro/assets/services/sharp" },
  },
});
