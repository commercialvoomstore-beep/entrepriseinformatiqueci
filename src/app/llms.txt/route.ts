import { BASE_URL } from "@/lib/seo-meta";
import { services } from "@/lib/data/catalog.js";
import { BOUTIQUE_CATEGORIES, getProductsForCategory } from "@/components/boutiqueData.js";
import { getShopContent } from "@/components/boutiqueContent.js";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Entreprise informatique",
    "",
    "> Société informatique à Angré Star 14, Abidjan, Côte d'Ivoire : services IT aux entreprises et boutique de licences logicielles. Téléphone et WhatsApp : +225 05 01 66 7171. E-mail : contact@entrepriseinformatique.ci.",
    "",
    "## Services",
    ...(services as Array<{ label: string; href: string }>).map(
      (s) => `- [${s.label}](${BASE_URL}${s.href})`,
    ),
    "",
    "## Boutique de licences",
    getShopContent()!.intro,
  ];

  for (const category of BOUTIQUE_CATEGORIES) {
    const content = getShopContent(category.slug)!;
    const products = getProductsForCategory(category.slug);
    const url = `${BASE_URL}/boutique-informatique/${category.slug}`;
    lines.push("", `### [${category.name}](${url})`, content.intro ?? "");
    content.prices.forEach((p, i) =>
      lines.push(`- [${p.name}](${url}/${products[i]!.slug}) : ${p.price}`),
    );
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
