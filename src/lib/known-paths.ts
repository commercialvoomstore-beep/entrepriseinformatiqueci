import { services, articles } from "./data/catalog.js";
import { extraServices } from "../components/extraServices.js";
import { BOUTIQUE_PRODUCTS, BOUTIQUE_CATEGORIES } from "../components/boutiqueData.js";

const STATIC_PATHS = ["/abonnements", "/services", "/a-propos", "/contact"];

/** Tous les chemins connus du site, en dehors de la page d'accueil ("/"). */
export function getKnownPaths(): string[] {
  const paths: string[] = [
    ...STATIC_PATHS,
    ...(services as Array<{ href: string }>).map((s) => s.href),
    ...(extraServices as Array<{ href: string }>).map((s) => s.href),
    ...(articles as Array<{ href: string }>).map((a) => a.href),
    "/boutique-informatique",
    ...(BOUTIQUE_CATEGORIES as Array<{ slug: string }>).map(
      (c) => `/boutique-informatique/${c.slug}`,
    ),
    ...(BOUTIQUE_PRODUCTS as Array<{ slug: string; category: string }>).map(
      (p) => `/boutique-informatique/${p.category}/${p.slug}`,
    ),
  ];
  return paths;
}

/** Segments pour generateStaticParams() du catch-all app/[...slug]/page.tsx. */
export function getKnownSlugParams(): Array<{ slug: string[] }> {
  return getKnownPaths().map((path) => ({
    slug: path.replace(/^\//, "").split("/"),
  }));
}
