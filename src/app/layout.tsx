import type { Metadata, Viewport } from "next";
import { Amiri, IBM_Plex_Mono } from "next/font/google";
import "@fontsource/clarity-city/400.css";
import "@fontsource/clarity-city/500.css";
import "@fontsource/clarity-city/600.css";
// The footer wordmark.
import "@fontsource/clarity-city/800.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import {
  isIndexable,
  SITE_DESCRIPTION,
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_SAME_AS,
  SITE_URL,
} from "@/lib/site";

const plexMono = IBM_Plex_Mono({
  variable: "--font-meta-face",
  subsets: ["latin"],
  weight: ["600"],
});

const amiri = Amiri({
  variable: "--font-arabic-face",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#061526" },
  ],
};

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}, the ${SITE_LEGAL_NAME}`,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_LEGAL_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "./" },
  openGraph: {
    title: `${SITE_NAME} | ${SITE_LEGAL_NAME}`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_GB",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_LEGAL_NAME}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
};

// Applies a saved choice before the first paint.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  legalName: SITE_LEGAL_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  foundingDate: "1963",
  description: SITE_DESCRIPTION,
  sameAs: SITE_SAME_AS,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${plexMono.variable} ${amiri.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="type-cta absolute -top-16 left-4 z-[60] bg-page px-4 py-3 text-fg transition-[top] duration-200 focus:top-4"
        >
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
