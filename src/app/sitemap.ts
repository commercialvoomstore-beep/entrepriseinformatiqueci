import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo-meta";
import { getKnownPaths } from "@/lib/known-paths";

// Date du lundi de la semaine en cours : le sitemap change une fois par
// semaine, ce qui signale à Google un contenu rafraîchi chaque semaine.
function weeklyLastMod(): string {
  const now = new Date();
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = weeklyLastMod();

  const entries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
  ];

  const priorityByPath = (path: string): number => {
    if (path === "/abonnements" || path === "/services" || path === "/boutique-informatique") {
      return 0.9;
    }
    if (path === "/a-propos") return 0.6;
    if (path === "/contact") return 0.7;
    if (path.startsWith("/boutique-informatique/")) {
      // Catégories (1 segment après le préfixe) vs produits (2 segments).
      const depth = path.replace("/boutique-informatique/", "").split("/").length;
      return depth === 1 ? 0.8 : 0.7;
    }
    if (path.startsWith("/services/")) return 0.8;
    return 0.7;
  };

  for (const path of getKnownPaths()) {
    entries.push({
      url: `${BASE_URL}${path}`,
      lastModified,
      changeFrequency: "weekly",
      priority: priorityByPath(path),
    });
  }

  return entries;
}
