import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://utkarshkantkhare.vercel.app";
const siteTitle = "Utkarsh Kant Khare | Senior React Native Engineer";
const siteDescription =
  "Senior React Native engineer building AI-powered mobile products at enterprise scale. Lead developer of MAVIC, used by 8,000 field sales representatives across India.";

export const viewport: Viewport = {
  themeColor: "#0a0b08",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: "yAiFum3VhjfxUKhtiwlwLOvFyKPr3UuLQOpNrbWkQEw" },
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "React Native",
    "React Native Developer",
    "Senior Mobile Engineer",
    "TypeScript",
    "Android",
    "iOS",
    "Mobile Application Development",
    "AI Mobile",
  ],
  authors: [{ name: "Utkarsh Kant Khare" }],
  creator: "Utkarsh Kant Khare",
  publisher: "Utkarsh Kant Khare",
  applicationName: "Utkarsh Kant Khare Portfolio",
  category: "technology",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Utkarsh Kant Khare Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Utkarsh Kant Khare Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Utkarsh Kant Khare",
        jobTitle: "Senior React Native Engineer",
        url: siteUrl,
        email: "utkarshkantkhare@gmail.com",
        sameAs: [
          "https://github.com/whoutkarshkant",
          "https://www.linkedin.com/in/utkarsh-kant-khare/",
        ],
        knowsAbout: [
          "React Native",
          "TypeScript",
          "Android",
          "iOS",
          "Mobile Architecture",
          "AI Workflows",
        ],
      },
      {
        "@type": "WebSite",
        name: "Utkarsh Kant Khare Portfolio",
        url: siteUrl,
        description: siteDescription,
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className={`${space.variable} ${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
