// @ts-check
import { defineConfig } from "astro/config";
import markdoc from "@astrojs/markdoc";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

/**
 * L'admin Keystatic (/keystatic) a besoin d'un serveur Node.
 * → Il n'est chargé qu'en `astro dev` (ou si KEYSTATIC_ADMIN=true, ce qui exige alors un adapter).
 * → Le build de prod reste 100 % statique, sans React ni route serveur : prêt pour l'hébergement
 *   mutualisé Infomaniak.
 */
const isDev = process.argv.includes("dev");
const withAdmin = isDev || process.env.KEYSTATIC_ADMIN === "true";

export default defineConfig({
  site: "https://jardin-public.fr",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory", // /nous/index.html → URLs propres sur Apache
  },
  integrations: [
    markdoc(),
    sitemap({
      filter: (page) => !page.includes("/keystatic"),
    }),
    ...(withAdmin ? [react(), keystatic()] : []),
  ],
});
