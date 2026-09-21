// @ts-expect-error - JSX source file without types
import { services, articles } from "../components/SiteApp.jsx";

export const BASE_URL = "https://www.entrepriseinformatique.ci";

export interface PageSeo {
  title: string;
  description: string;
  type: "website" | "article";
  image?: string | undefined;
}

const STATIC_PAGES: Record<string, PageSeo> = {
  "/": {
    title: "Services Informatiques pour Entreprises à Abidjan | Entreprise informatique",
    description:
      "Infogérance, cybersécurité, cloud, réseaux et développement sur-mesure : votre partenaire informatique unique à Angré Star 14, Abidjan. Audit informatique offert.",
    type: "website",
  },
  "/services": {
    title: "Nos Services Informatiques à Abidjan | Entreprise informatique",
    description:
      "Découvrez nos 15 services informatiques à Abidjan : infogérance, support, cybersécurité, réseaux, cloud Microsoft 365, téléphonie IP, développement et Starlink.",
    type: "website",
  },
  "/abonnements": {
    title: "Abonnements & Offres Informatiques pour PME à Abidjan | Entreprise informatique",
    description:
      "Contrats de maintenance et d'infogérance mensuels pour PME à Abidjan : supervision, sécurité, support et sauvegarde. Formules claires, devis personnalisé.",
    type: "website",
  },
  "/a-propos": {
    title: "L'entreprise — Expert Informatique à Angré Star 14, Abidjan",
    description:
      "Entreprise informatique, prestataire IT basé à Angré Star 14, Abidjan : équipe certifiée, interventions rapides et accompagnement des PME en Côte d'Ivoire.",
    type: "website",
  },
  "/contact": {
    title: "Contact — Entreprise informatique Abidjan | Devis & Audit",
    description:
      "Contactez Entreprise informatique à Angré Star 14, Abidjan : +225 05 01 66 7171, contact@entrepriseinformatique.ci ou WhatsApp. Réponse rapide et devis gratuit.",
    type: "website",
  },
  "/plan-du-site": {
    title: "Plan du site — Entreprise informatique | Abidjan",
    description:
      "Plan du site complet d'Entreprise informatique : services, abonnements, articles et contact à Abidjan, Côte d'Ivoire.",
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

const serviceList = services as ServiceEntry[];
const articleList = articles as ArticleEntry[];

export function getPageSeo(pathname: string): PageSeo {
  const path = pathname === "" ? "/" : pathname.replace(/\/+$/, "") || "/";

  const staticPage = STATIC_PAGES[path];
  if (staticPage) return staticPage;

  const service = serviceList.find((s) => s.href === path);
  if (service) {
    return {
      title: service.seoTitle || `${service.pageTitle || service.label} | Entreprise informatique`,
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

  return {
    title: "Page introuvable | Entreprise informatique Abidjan",
    description:
      "Cette page n'existe pas ou a été déplacée. Retrouvez nos services informatiques à Abidjan sur la page d'accueil.",
    type: "website",
  };
}

export function isKnownPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return (
    Boolean(STATIC_PAGES[path]) ||
    serviceList.some((s) => s.href === path) ||
    articleList.some((a) => a.href === path)
  );
}

export function getFaq(pathname: string): Array<{ q: string; a: string }> | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  const service = serviceList.find((s) => s.href === path);
  if (service?.faq?.length) return service.faq;
  const article = articleList.find((a) => a.href === path);
  if (article?.faq?.length) return article.faq;
  return undefined;
}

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

export function buildHeadForPath(pathname: string) {
  const seo = getPageSeo(pathname);
  const url = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;
  const known = isKnownPath(pathname);
  const faq = getFaq(pathname);

  const meta: Array<Record<string, string>> = [
    { title: seo.title },
    { name: "description", content: seo.description },
    { name: "keywords", content: SEO_KEYWORDS_CONTENT },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:type", content: seo.type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: "Entreprise informatique" },
    { property: "og:locale", content: "fr_CI" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: seo.title },
    { name: "twitter:description", content: seo.description },
    {
      name: "robots",
      content: known
        ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        : "noindex, follow",
    },
  ];

  if (seo.image?.startsWith("https://")) {
    meta.push({ property: "og:image", content: seo.image });
    meta.push({ name: "twitter:image", content: seo.image });
  }

  const scripts: Array<{ type: string; children: string }> = [];

  if (known) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(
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
      ),
    });

    if (pathname !== "/") {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: `${BASE_URL}/` },
            { "@type": "ListItem", position: 2, name: seo.title, item: url },
          ],
        }),
      });
    }

    if (faq) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      });
    }
  }

  return {
    meta,
    links: known ? [{ rel: "canonical", href: url }] : [],
    scripts,
  };
}
