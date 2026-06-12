import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "../../context/them_contest";
import { Toaster } from "sonner";
import {
  ConditionalFooter,
  ConditionalNavBar,
  ConditionalVisitorAssistant,
} from "@/components/ConditionalSiteChrome";
import FaviconUpdater from "@/components/FaviconUpdater";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://alihasan.cloud"),
  title: {
    default: "Ali Hasan - JavaScript Developer | مطور جافا سكريبت",
    template: "%s | Ali Hasan Portfolio",
  },
  description: "Ali Hasan - Professional JavaScript Developer specializing in React, Next.js, TypeScript, and Node.js. Building modern, scalable web applications. علي حسن - مطور جافا سكريبت محترف متخصص في React و Next.js و TypeScript",
  keywords: [
    // English Keywords
    "JavaScript Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Portfolio",
    "Web Development",
    "React Portfolio",
    "Next.js Portfolio",
    "JavaScript Portfolio",
    // Arabic Keywords
    "مطور جافا سكريبت",
    "مطور React",
    "مطور Next.js",
    "مطور TypeScript",
    "مطور Node.js",
    "مطور ويب",
    "مطور واجهات",
    "مطور Full Stack",
    "معرض أعمال",
    "برمجة مواقع",
    "معرض أعمال React",
    "معرض أعمال Next.js",
    "معرض أعمال جافا سكريبت",
  ],
  authors: [{ name: "Ali Hasan", url: "https://alihasan.cloud" }],
  creator: "Ali Hasan",
  publisher: "Ali Hasan",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
    url: "https://alihasan.cloud",
    siteName: "Ali Hasan Portfolio",
    title: "Ali Hasan - JavaScript Developer | مطور جافا سكريبت",
    description: "Professional JavaScript Developer specializing in React, Next.js, TypeScript, and Node.js. Building modern, scalable web applications.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Ali Hasan - JavaScript Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Hasan - JavaScript Developer | مطور جافا سكريبت",
    description: "Professional JavaScript Developer specializing in React, Next.js, TypeScript, and Node.js.",
    images: ["/images/logo.png"],
    creator: "@alihasan",
  },
  alternates: {
    canonical: "https://alihasan.cloud",
    languages: {
      "en-US": "https://alihasan.cloud",
      "ar-SA": "https://alihasan.cloud",
    },
  },
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
      { url: "/images/logo_dark_mood.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: "/images/logo.png",
  },
  manifest: "/manifest.json",
  category: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ali Hasan",
    alternateName: "علي حسن",
    url: "https://alihasan.cloud",
    jobTitle: "JavaScript Developer",
    description: "Professional JavaScript Developer specializing in React, Next.js, TypeScript, and Node.js",
    knowsAbout: [
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Web Development",
      "Frontend Development",
      "Full Stack Development",
    ],
    sameAs: [
      "https://alihasan.cloud",
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/images/logo.png" type="image/png" id="favicon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function updateFavicon() {
                  const isDark = document.documentElement.classList.contains('dark');
                  const favicon = document.getElementById('favicon') || document.querySelector("link[rel='icon']");
                  if (favicon) {
                    favicon.href = isDark 
                      ? '/images/logo_dark_mood.png' 
                      : '/images/logo.png';
                  }
                }
                updateFavicon();
                const observer = new MutationObserver(updateFavicon);
                observer.observe(document.documentElement, {
                  attributes: true,
                  attributeFilter: ['class']
                });
                window.addEventListener('storage', updateFavicon);
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <FaviconUpdater />
          <Toaster richColors position="top-center" />
          <ConditionalNavBar />
          {children}
          <ConditionalFooter />
          <ConditionalVisitorAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
