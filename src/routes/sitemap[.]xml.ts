import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
// @ts-expect-error - JSX source file without types
import { services, articles } from "../components/SiteApp.jsx";
// @ts-expect-error - JS source file without types
import { extraServices } from "../components/extraServices.js";
// @ts-expect-error - JS source file without types
import { BOUTIQUE_PRODUCTS, BOUTIQUE_CATEGORIES } from "../components/boutiqueData.js";

const BASE_URL = "https://www.entrepriseinformatique.ci";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/abonnements", changefreq: "weekly", priority: "0.9" },
          { path: "/services", changefreq: "weekly", priority: "0.9" },
          { path: "/a-propos", changefreq: "weekly", priority: "0.6" },
          { path: "/contact", changefreq: "weekly", priority: "0.7" },
          ...(services as Array<{ href: string }>).map((s) => ({
            path: s.href,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          ...(extraServices as Array<{ href: string }>).map((s) => ({
            path: s.href,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          ...(articles as Array<{ href: string }>).map((a) => ({
            path: a.href,
            changefreq: "weekly" as const,
            priority: "0.7",
          })),
          { path: "/boutique-informatique", changefreq: "weekly" as const, priority: "0.9" },
          ...(BOUTIQUE_CATEGORIES as Array<{ slug: string }>).map((c) => ({
            path: `/boutique-informatique/${c.slug}`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          ...(BOUTIQUE_PRODUCTS as Array<{ slug: string; category: string }>).map((p) => ({
            path: `/boutique-informatique/${p.category}/${p.slug}`,
            changefreq: "weekly" as const,
            priority: "0.7",
          })),
        ];

        // Date du lundi de la semaine en cours : le sitemap change une fois par semaine,
        // ce qui signale à Google un contenu rafraîchi chaque semaine.
        const now = new Date();
        const monday = new Date(
          Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
        );
        monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
        const lastmod = monday.toISOString().slice(0, 10);

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
