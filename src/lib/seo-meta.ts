// @ts-expect-error - JSX source file without types
import { services, articles } from "../components/SiteApp.jsx";
// @ts-expect-error - JS source file without types
import { extraServices } from "../components/extraServices.js";
// @ts-expect-error - JSX source file without types
import { getBoutiqueSeoData } from "../components/BoutiquePages.jsx";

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
      children: JSON.stringify(websiteJsonLd),
    });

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
