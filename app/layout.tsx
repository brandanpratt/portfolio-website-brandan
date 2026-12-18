import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, site } from "./data/site";
import { Spotlight } from "./components/layout/Spotlight";
import { AskBrandan } from "./components/chat/AskBrandan";
import { JsonLd, siteGraph } from "./lib/jsonld";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#0b1424",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "software engineer",
    "full-stack engineer",
    "API integrations",
    "data engineering",
    "contract software engineer",
    "asynchronous remote contractor",
    "TypeScript",
    "React",
    "REST API development",
    "SQL optimization",
    "workflow automation",
    "software engineer Bahamas",
    "software engineer Caribbean",
    "Brandan Pratt",
  ],
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@brxn94",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: false,
    follow: false,
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
  category: "technology",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="relative min-h-dvh font-sans antialiased selection:text-fg">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-on-accent"
        >
          Skip to content
        </a>
        <JsonLd data={siteGraph} />
        <Spotlight />
        {children}
        <AskBrandan />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
