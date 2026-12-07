// Inyecta meta tags y JSON-LD en el HTML ESTÁTICO durante el build
// y genera robots.txt y sitemap.xml a partir de los archivos de config.
import { business } from "../src/config/business.js";
import { content } from "../src/config/content.js";
import { seo, buildSchemas } from "../src/config/seo.js";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
const abs = (p) => (p.startsWith("http") ? p : `${business.url}${p}`);

export function seoPlugin() {
  return {
    name: "seo-inject",
    transformIndexHtml() {
      const img = abs(seo.ogImage);
      const tags = [
        { tag: "title", children: seo.title, injectTo: "head" },
        ...[
          ["description", seo.description],
          ["keywords", seo.keywords.join(", ")],
          ["robots", "index, follow, max-image-preview:large"],
          ["geo.region", "CO-RIS"],
          ["geo.placename", business.address.city],
          ["theme-color", seo.themeColor],
        ].map(([name, c]) => ({
          tag: "meta",
          attrs: { name, content: c },
          injectTo: "head",
        })),
        ...[
          ["og:type", "website"],
          ["og:locale", "es_CO"],
          ["og:site_name", business.name],
          ["og:title", seo.title],
          ["og:description", seo.description],
          ["og:url", business.url],
          ["og:image", img],
        ].map(([property, c]) => ({
          tag: "meta",
          attrs: { property, content: c },
          injectTo: "head",
        })),
        ...[
          ["twitter:card", "summary_large_image"],
          ["twitter:title", seo.title],
          ["twitter:description", seo.description],
          ["twitter:image", img],
        ].map(([name, c]) => ({
          tag: "meta",
          attrs: { name, content: c },
          injectTo: "head",
        })),
        {
          tag: "link",
          attrs: { rel: "canonical", href: business.url },
          injectTo: "head",
        },
        {
          tag: "link",
          attrs: {
            rel: "preload",
            as: "image",
            href: content.hero.image.src,
            fetchpriority: "high",
          },
          injectTo: "head",
        },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(buildSchemas(business, content)),
          injectTo: "head",
        },
        {
          tag: "noscript",
          children: `<h1>${esc(seo.h1)}</h1><p>${esc(seo.description)}</p>`,
          injectTo: "body-prepend",
        },
      ];
      return tags;
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nSitemap: ${business.url}/sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${business.url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url></urlset>\n`,
      });
    },
  };
}
