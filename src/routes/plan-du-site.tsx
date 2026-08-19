import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone, MessageCircle, ArrowRight } from "lucide-react";
// @ts-expect-error - JSX source file without types
import { services, articles } from "../components/SiteApp.jsx";

export const Route = createFileRoute("/plan-du-site")({
  head: () => ({
    meta: [
      { title: "Plan du site — Entreprise informatique | Abidjan" },
      {
        name: "description",
        content:
          "Plan du site complet d'Entreprise informatique : accédez rapidement à toutes nos pages de services, abonnements, articles et contact à Abidjan, Côte d'Ivoire.",
      },
      { property: "og:title", content: "Plan du site — Entreprise informatique | Abidjan" },
      {
        property: "og:description",
        content:
          "Plan du site complet d'Entreprise informatique à Abidjan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: PlanDuSite,
});

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Nos Offres", href: "/abonnements" },
  { label: "Nos services", href: "/services" },
  { label: "L'entreprise", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

function PlanDuSite() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight">Entreprise informatique</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="hover:text-red-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href="https://wa.me/2250501667171"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-slate-900 py-16 md:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Plan du site</h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Retrouvez ci-dessous l'ensemble des pages du site d'Entreprise informatique à Abidjan.
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Pages principales */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">1</span>
              Pages principales
            </h2>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group flex items-center justify-between text-slate-700 hover:text-red-600 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/sitemap.xml"
                  className="group flex items-center justify-between text-slate-700 hover:text-red-600 transition-colors"
                >
                  <span>Sitemap XML</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:col-span-2 lg:col-span-2">
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">2</span>
              Nos services ({services.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(services as Array<{ label: string; href: string }>).map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="group flex items-start justify-between text-slate-700 hover:text-red-600 transition-colors py-1"
                  >
                    <span className="pr-2">{service.label}</span>
                    <ArrowRight className="w-4 h-4 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Articles / Blog */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">3</span>
              Articles & guides
            </h2>
            {(articles as Array<{ label: string; href: string }>).length === 0 ? (
              <p className="text-slate-500">Aucun article publié pour le moment.</p>
            ) : (
              <ul className="space-y-3">
                {(articles as Array<{ label: string; href: string }>).map((article) => (
                  <li key={article.href}>
                    <Link
                      to={article.href}
                      className="group flex items-center justify-between text-slate-700 hover:text-red-600 transition-colors"
                    >
                      <span>{article.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Contact */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:col-span-2 lg:col-span-2">
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">4</span>
              Contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <a
                href="tel:+2250501667171"
                className="flex items-center gap-3 text-slate-700 hover:text-red-600 transition-colors"
              >
                <Phone className="w-5 h-5 text-red-600" />
                <span>+225 05 01 66 7171</span>
              </a>
              <a
                href="mailto:contact@entrepriseinformatique.ci"
                className="flex items-center gap-3 text-slate-700 hover:text-red-600 transition-colors break-all"
              >
                <Mail className="w-5 h-5 text-red-600 shrink-0" />
                <span>contact@entrepriseinformatique.ci</span>
              </a>
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="w-5 h-5 text-red-600 shrink-0" />
                <span>Angré Star 14, Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </div>
        </div>

        {/* XML sitemap CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Vous souhaitez soumettre le site à Google Search Console ?
          </p>
          <a
            href="/sitemap.xml"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Voir le sitemap XML
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Entreprise informatique. Tous droits réservés.
          </p>
          <Link to="/" className="text-sm hover:text-white transition-colors">
            Retour à l'accueil
          </Link>
        </div>
      </footer>
    </div>
  );
}
