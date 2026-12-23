import type { Metadata } from "next";
import { services, articles } from "./data/catalog.js";
import { extraServices } from "../components/extraServices.js";
import {
  getBoutiqueSeoData,
  getCategoryBySlug,
  getProductBySlug,
  getProductsForCategory,
  BOUTIQUE_CATEGORIES,
} from "../components/boutiqueData.js";
import { getShopContent, priceValue, UNCONFIRMED_PRICES } from "../components/boutiqueContent.js";

export const BASE_URL = "https://www.entrepriseinformatique.ci";

export interface PageSeo {
  title: string;
  description: string;
  type: "website" | "article";
  image?: string | undefined;
}

const STATIC_PAGES: Record<string, PageSeo> = {
  "/": {
    title: "Entreprise Informatique Abidjan | Dépannage & Services IT",
    description:
      "Société informatique à Angré, Abidjan : dépannage, maintenance, réseau, caméras et Starlink pour PME. Intervention rapide. Appelez le 05 01 66 71 71 !",
    type: "website",
  },
  "/services": {
    title: "Services Informatiques Abidjan : Réseau, Sécurité, Cloud",
    description:
      "Prestataire informatique à Abidjan : infogérance, dépannage, réseau, cybersécurité, Microsoft 365, vidéosurveillance, Starlink. Devis gratuit !",
    type: "website",
  },
  "/abonnements": {
    title: "Contrat Maintenance Informatique PME Abidjan | Abonnement",
    description:
      "Abonnement de maintenance et d'infogérance pour PME à Abidjan : supervision, sécurité, support et sauvegarde dans un seul contrat. Devis personnalisé !",
    type: "website",
  },
  "/a-propos": {
    title: "Qui Sommes-Nous ? Entreprise Informatique Abidjan",
    description:
      "Entreprise informatique basée à Angré Star 14 (Cocody), Abidjan : une équipe certifiée qui accompagne les PME de Côte d'Ivoire. Découvrez-nous !",
    type: "website",
  },
  "/contact": {
    title: "Contact Entreprise Informatique Abidjan | Devis Gratuit",
    description:
      "Appelez le 05 01 66 71 71 ou écrivez-nous sur WhatsApp : Entreprise informatique, Angré Star 14, Abidjan. Réponse rapide et devis gratuit. Contactez-nous !",
    type: "website",
  },
};

type ServiceEntry = {
  href: string;
  seoTitle?: string;
  pageTitle?: string;
  label: string;
  seoDesc?: string;
  desc?: string;
  image?: string;
  faq?: Array<{ q: string; a: string }>;
};

type ArticleEntry = {
  href: string;
  seoTitle?: string;
  title: string;
  seoDesc?: string;
  image?: string;
  faq?: Array<{ q: string; a: string }>;
};

const serviceList = [...services, ...extraServices] as ServiceEntry[];
const articleList = articles as ArticleEntry[];

export function getPageSeo(pathname: string): PageSeo {
  const path = pathname === "" ? "/" : pathname.replace(/\/+$/, "") || "/";

  const staticPage = STATIC_PAGES[path];
  if (staticPage) return staticPage;

  const service = serviceList.find((s) => s.href === path);
  if (service) {
    return {
      title: service.seoTitle || `${service.pageTitle || service.label}`,
      description: service.seoDesc || service.desc || STATIC_PAGES["/"]!.description,
      type: "website",
      image: service.image,
    };
  }

  const article = articleList.find((a) => a.href === path);
  if (article) {
    return {
      title: article.seoTitle || article.title,
      description: article.seoDesc || STATIC_PAGES["/"]!.description,
      type: "article",
      image: article.image,
    };
  }

  if (path === "/boutique-informatique" || path.startsWith("/boutique-informatique/")) {
    const seo = getBoutiqueSeoData(path);
    if (seo) {
      return { title: seo.title, description: seo.description, type: "website" };
    }
  }

  return {
    title: "Page Introuvable Abidjan, Côte d'Ivoire",
    description:
      "Cette page n'existe pas ou a été déplacée. Retrouvez nos services informatiques à Abidjan, Côte d'Ivoire sur la page d'accueil.",
    type: "website",
  };
}

export function isKnownPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/boutique-informatique" || path.startsWith("/boutique-informatique/")) {
    return getBoutiqueSeoData(path) !== null;
  }
  return (
    Boolean(STATIC_PAGES[path]) ||
    serviceList.some((s) => s.href === path) ||
    articleList.some((a) => a.href === path)
  );
}

const HOME_FAQ: Array<{ q: string; a: string }> = [
  {
    q: "Quels services propose votre entreprise informatique à Abidjan ?",
    a: "Nous couvrons l'ensemble des besoins IT d'une entreprise : infogérance, support et maintenance informatique, réseaux et câblage, cybersécurité, cloud Microsoft 365, téléphonie IP, développement web et logiciel, mais aussi la sécurité physique de vos locaux (vidéosurveillance, contrôle d'accès, alarme anti-intrusion, sécurité incendie) et l'interconnexion de plusieurs sites.",
  },
  {
    q: "Intervenez-vous uniquement à Abidjan ou partout en Côte d'Ivoire ?",
    a: "Notre siège est basé à Angré Star 14, Abidjan, mais nous intervenons partout en Côte d'Ivoire, y compris pour des entreprises multi-sites reliant la capitale économique à l'intérieur du pays.",
  },
  {
    q: "Travaillez-vous avec des PME ou seulement de grands comptes ?",
    a: "Les deux. Nos offres d'infogérance et nos services sont pensés pour s'adapter aussi bien aux petites structures qu'aux grands comptes, avec des formules et un périmètre ajustés à chaque taille d'entreprise.",
  },
  {
    q: "Comment se déroule un premier contact avec vous ?",
    a: "Nous commençons généralement par un audit informatique de votre existant (postes, serveurs, réseau, sécurité) afin d'identifier vos priorités réelles, puis nous vous proposons un plan d'action et un devis adapté à votre budget.",
  },
  {
    q: "Proposez-vous des contrats de maintenance mensuels ?",
    a: "Oui. Nous proposons des abonnements d'infogérance et de maintenance avec des formules claires (supervision, sécurité, support, sauvegarde), consultables sur notre page Abonnements.",
  },
  {
    q: "Quel est le délai d'intervention en cas de panne ou d'incident ?",
    a: "Le délai dépend du contrat souscrit : nos offres d'infogérance incluent des engagements de niveau de service (SLA) qui définissent des délais d'intervention garantis selon la criticité de l'incident.",
  },
];

export function getFaq(pathname: string): Array<{ q: string; a: string }> | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return HOME_FAQ;
  const service = serviceList.find((s) => s.href === path);
  if (service?.faq?.length) return service.faq;
  const article = articleList.find((a) => a.href === path);
  if (article?.faq?.length) return article.faq;
  return undefined;
}

/**
 * Signal structuré dédié pour le nom du site affiché par Google à côté du
 * favicon dans les résultats de recherche. Google documente le schéma
 * WebSite avec un champ "name" explicite comme le signal le plus fiable
 * pour ce nom de site (plus fiable que og:site_name ou le <title>).
 */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Entreprise informatique",
  url: BASE_URL,
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Entreprise informatique",
  url: BASE_URL,
  image: `${BASE_URL}/favicon.png`,
  telephone: "+225 05 01 66 71 71",
  email: "contact@entrepriseinformatique.ci",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Angré Star 14",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  areaServed: "Côte d'Ivoire",
  description:
    "Prestataire informatique à Abidjan : infogérance, cybersécurité, réseaux, cloud, téléphonie IP, développement et vente de matériel.",
};

/** Requêtes réelles issues de Google Search Console (mots-clés du site). */
export const SEO_KEYWORDS: string[] = [
  "entreprise informatique",
  "entreprise informatique abidjan",
  "entreprise informatique à proximité",
  "entreprise informatique stage",
  "entreprise d'informatique",
  "entreprise d'informatique stage",
  "entreprises en informatique",
  "informatique entreprise",
  "firme informatique",
  "societe informatique",
  "société informatique",
  "société de services it",
  "société services informatiques",
  "ssii ivoirienne",
  "liste des entreprise informatique en cote d'ivoire",
  "liste entreprise informatique",
  "entreprise de services informatiques",
  "entreprise de service numérique",
  "entreprise de prestation de service informatique",
  "prestataire informatique",
  "prestataire de service informatique",
  "prestation it",
  "fournisseur it",
  "entreprise it",
  "it service company",
  "intégrateur informatique",
  "entreprise de technologie",
  "service informatique",
  "services informatique",
  "services informatiques",
  "solution informatique",
  "solutions informatiques",
  "assistance informatique",
  "support informatique",
  "support technique informatique",
  "dépannage informatique",
  "dépannage ordinateur autour de moi",
  "reparateur ordinateur autour de moi",
  "réparation d'ordinateur",
  "laptop repair shop near me",
  "magasin informatique autour de moi",
  "local businesses near me",
  "maintenance informatique",
  "entreprise de maintenance informatique",
  "maintenancier informatique",
  "infogérance",
  "infogérance informatique",
  "entreprise de cybersécurité",
  "réseau informatique",
  "reseaux informatique",
  "entreprise réseau informatique",
  "entreprise infrastructure réseau",
  "système informatique",
  "informatique industriel",
  "génie informatique",
  "informaticien",
  "informaticien abidjan",
  "informaticienne",
  "recherche informaticien",
  "technicien informatique",
  "techniciens informatiques",
  "spécialiste informatique",
  "informatique",
  "informatique abidjan",
  "hiperdist abidjan",
  "star informatique",
  "usage professionnel",
];

export const SEO_KEYWORDS_CONTENT = SEO_KEYWORDS.join(", ");

/**
 * Métadonnées Next.js (balises <head>) pour un chemin donné — consommé par
 * generateMetadata() dans app/page.tsx et app/[...slug]/page.tsx.
 */
export function buildMetadata(pathname: string): Metadata {
  const seo = getPageSeo(pathname);
  const url = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;
  const known = isKnownPath(pathname);

  const images = seo.image?.startsWith("https://") ? [{ url: seo.image }] : undefined;

  return {
    title: seo.title,
    description: seo.description,
    keywords: SEO_KEYWORDS_CONTENT,
    alternates: known ? { canonical: url } : undefined,
    robots: known
      ? {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        }
      : { index: false, follow: true },
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: seo.type,
      url,
      siteName: "Entreprise informatique",
      locale: "fr_CI",
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title: seo.title,
      description: seo.description,
      images: images?.map((i) => i.url),
    },
  };
}

/**
 * Scripts JSON-LD (données structurées) à injecter dans la page via des
 * balises <script type="application/ld+json">. Next.js n'a pas de champ
 * Metadata dédié pour le JSON-LD, donc ceci est rendu côté composant de page.
 */
export function buildJsonLd(pathname: string): Record<string, unknown>[] {
  const known = isKnownPath(pathname);
  if (!known) return [];

  if (pathname === "/boutique-informatique" || pathname.startsWith("/boutique-informatique/")) {
    return buildShopJsonLd(pathname);
  }

  const seo = getPageSeo(pathname);
  const url = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;
  const faq = getFaq(pathname);

  const scripts: Record<string, unknown>[] = [
    websiteJsonLd,
    pathname === "/"
      ? organizationJsonLd
      : {
          "@context": "https://schema.org",
          "@type": seo.type === "article" ? "Article" : "Service",
          name: seo.title,
          headline: seo.title,
          description: seo.description,
          url,
          provider: organizationJsonLd,
        },
  ];

  if (pathname !== "/") {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: seo.title, item: url },
      ],
    });
  }

  if (faq) {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return scripts;
}

function productJsonLd(product: {
  name: string;
  slug: string;
  image: string;
  price: string;
  description: string;
  category: string;
}) {
  const url = `${BASE_URL}/boutique-informatique/${product.category}/${product.slug}`;
  return {
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${BASE_URL}${product.image}`,
    url,
    ...(UNCONFIRMED_PRICES.has(product.category)
      ? {}
      : {
          offers: {
            "@type": "Offer",
            price: priceValue(product),
            priceCurrency: "XOF",
            url,
            seller: { "@type": "Organization", name: "Entreprise informatique" },
          },
        }),
  };
}

function buildShopJsonLd(pathname: string): Record<string, unknown>[] {
  const [categorySlug, productSlug] = pathname.split("/").slice(2);
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const product = productSlug ? getProductBySlug(productSlug) : undefined;

  const crumbs = [
    { name: "Accueil", item: `${BASE_URL}/` },
    { name: "Boutique", item: `${BASE_URL}/boutique-informatique` },
    ...(category
      ? [{ name: category.name, item: `${BASE_URL}/boutique-informatique/${category.slug}` }]
      : []),
    ...(product ? [{ name: product.name, item: `${BASE_URL}${pathname}` }] : []),
  ];

  const scripts: Record<string, unknown>[] = [
    websiteJsonLd,
    organizationJsonLd,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
  ];

  if (product) {
    scripts.push({ "@context": "https://schema.org", ...productJsonLd(product) });
    return scripts;
  }

  const items = category
    ? getProductsForCategory(category.slug).map(productJsonLd)
    : BOUTIQUE_CATEGORIES.map((c) => ({
        "@type": "WebPage",
        name: c.name,
        url: `${BASE_URL}/boutique-informatique/${c.slug}`,
      }));
  scripts.push({
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  });

  const content = getShopContent(category?.slug);
  if (content) {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return scripts;
}
