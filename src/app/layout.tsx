import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "./providers";
import { BASE_URL } from "@/lib/seo-meta";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Entreprise Informatique Abidjan | Dépannage & Services IT",
    template: "%s",
  },
  description:
    "Société informatique à Angré, Abidjan : dépannage, maintenance, réseau, caméras et Starlink pour PME. Intervention rapide. Appelez le 05 01 66 71 71 !",
  authors: [{ name: "Entreprise informatique" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    siteName: "Entreprise informatique",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  other: {
    "apple-mobile-web-app-status-bar-style": "black",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
