import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error - JSX source file without types
import App from "../components/SiteApp.jsx";
import { buildHeadForPath } from "../lib/seo-meta";

export const Route = createFileRoute("/")({
  head: () => buildHeadForPath("/"),
  component: Index,
});

function Index() {
  return <App />;
}
