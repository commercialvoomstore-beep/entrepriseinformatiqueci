import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error - JSX source file without types
import App from "../components/SiteApp.jsx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Services Informatiques pour Entreprises à Abidjan | Entreprise informatique",
      },
      {
        name: "description",
        content:
          "Infogérance, cybersécurité, cloud, réseaux et développement sur-mesure : votre partenaire informatique unique à Angré Star 14, Abidjan. Audit gratuit.",
      },
      {
        property: "og:title",
        content: "Services Informatiques pour Entreprises à Abidjan | Entreprise informatique",
      },
      {
        property: "og:description",
        content:
          "Infogérance, cybersécurité, cloud, réseaux et développement sur-mesure à Angré Star 14, Abidjan. Audit informatique gratuit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <App />;
}
