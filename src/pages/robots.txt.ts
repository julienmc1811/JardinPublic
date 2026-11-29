import type { APIRoute } from "astro";

/** robots.txt généré au build : tout bloquer en préprod, ouvrir en production. */
export const GET: APIRoute = ({ site }) => {
  const preprod = import.meta.env.PUBLIC_SITE_ENV === "preprod";
  const body = preprod
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site)}\n`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
