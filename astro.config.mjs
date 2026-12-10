// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// LiveAudio marketing & documentation site — Astro static build.
// i18n: EN default at `/`, ES mirror at `/es/`. Pure design-token CSS, zero-React static site.
export default defineConfig({
  site: "https://liveaudio.opencohost.com",
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          es: "es",
        },
      },
    }),
  ],
});
