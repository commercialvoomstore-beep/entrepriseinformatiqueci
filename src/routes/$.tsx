import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error - JSX source file without types
import App from "../components/SiteApp.jsx";
import { buildHeadForPath } from "../lib/seo-meta";

export const Route = createFileRoute("/$")({
  head: ({ params }) => {
    const splat = (params as { _splat?: string })._splat ?? "";
    const pathname = `/${splat}`.replace(/\/+$/, "") || "/";
    return buildHeadForPath(pathname);
  },
  component: CatchAll,
});

function CatchAll() {
  return <App />;
}
