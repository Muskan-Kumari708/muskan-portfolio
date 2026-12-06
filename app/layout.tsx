// Sets the site's shared HTML shell, fonts, and default SEO metadata.
import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import localFont from "next/font/local";
import { getPortfolioData } from "@/lib/portfolio-data";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export async function generateMetadata(): Promise<Metadata> {
  const portfolio = await getPortfolioData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: portfolio.settings.siteTitle,
      template: "%s | Muskan Kumari",
    },
    description: portfolio.settings.metaDescription,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: portfolio.profile.name,
      title: portfolio.settings.siteTitle,
      description: portfolio.settings.metaDescription,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: portfolio.settings.siteTitle,
      description: portfolio.settings.metaDescription,
    },
    icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" nonce={nonce} strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
