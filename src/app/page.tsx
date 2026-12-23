import { Suspense } from "react";
import type { Metadata } from "next";
import App from "@/components/SiteApp.jsx";
import { buildMetadata, buildJsonLd } from "@/lib/seo-meta";

export function generateMetadata(): Metadata {
  return buildMetadata("/");
}

export default function Home() {
  const jsonLd = buildJsonLd("/");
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
