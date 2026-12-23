import { Suspense } from "react";
import type { Metadata } from "next";
import App from "@/components/SiteApp.jsx";
import { buildMetadata, buildJsonLd } from "@/lib/seo-meta";
import { getKnownSlugParams } from "@/lib/known-paths";

export function generateStaticParams() {
  return getKnownSlugParams();
}

type Props = { params: Promise<{ slug: string[] }> };

function toPathname(slug: string[]) {
  return `/${slug.join("/")}`.replace(/\/+$/, "") || "/";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildMetadata(toPathname(slug));
}

export default async function CatchAll({ params }: Props) {
  const { slug } = await params;
  const pathname = toPathname(slug);
  const jsonLd = buildJsonLd(pathname);

  // Unknown paths are NOT redirected to Next's own not-found page: SiteApp's
  // own render logic already has a "page introuvable" fallback branch, kept
  // identical to the original SPA's behavior.
  return (
    <>
      {jsonLd.map((data, i) => (
        // eslint-disable-next-line react/no-danger
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </>
  );
}
