import "./globals.css";
import type { Metadata } from "next";
import { ReduxProvider } from "@/store/ReduxProvider";
import { ThemeManager } from "@/components/ThemeManager";

export const metadata: Metadata = {
  metadataBase: new URL("https://feed.yeshwanth.net"),
  title: "Personalized Content Dashboard — Modular News & Media Feed",
  description:
    "Your daily modular dashboard for aggregating, filtering, and reading news, media, and custom feeds in one place.",
  authors: [{ name: "V Yeshwanth Krishna", url: "https://yeshwanth.net" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://feed.yeshwanth.net/",
    title: "Personalized Content Dashboard — Modular News & Media Feed",
    description:
      "Your daily modular dashboard for aggregating, filtering, and reading news, media, and custom feeds in one place.",
  },
  twitter: {
    card: "summary",
    title: "Personalized Content Dashboard — Modular News & Media Feed",
    description:
      "Daily modular dashboard for news, media, and custom content feeds.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Personalized Content Dashboard",
    url: "https://feed.yeshwanth.net/",
    description:
      "Modular data aggregator and personalized dashboard for daily news, media, and content feeds.",
    applicationCategory: "NewsApplication",
    operatingSystem: "Any",
    author: {
      "@type": "Person",
      name: "V Yeshwanth Krishna",
      url: "https://yeshwanth.net/",
    },
  };

  return (
    <html lang="en" className="h-full">
      <body className="h-full vsc-initialized">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ReduxProvider>
          <ThemeManager>{children}</ThemeManager>
        </ReduxProvider>
      </body>
    </html>
  );
}