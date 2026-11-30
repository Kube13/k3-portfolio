import type { Metadata } from "next";
import "./globals.css";
import "./detail.css";
import "./iso-theme.css";
import "./freelance.css";
import "./portfolio-refresh.css";
import "./sakura.css";
import "./glitch-system.css";
import "./motion-system.css";
import "./sticky-nav.css";
import "./audio-system.css";
import "./site-motion-field.css";
import "./visitor-flow.css";
import { defaultMetadata, siteConfig } from "./site";
import AudioSystem from "./AudioSystem";
import SiteMotionField from "./SiteMotionField";

export const metadata: Metadata = {
  metadataBase: siteConfig.url,
  title: defaultMetadata.title,
  description: defaultMetadata.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultMetadata.title,
    description: defaultMetadata.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultMetadata.title,
    description: defaultMetadata.description,
    images: [siteConfig.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body><SiteMotionField />{children}<AudioSystem /></body>
    </html>
  );
}
