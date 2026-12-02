import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import localFont from "next/font/local";
import { fallbackPortfolio } from "@/lib/data";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: fallbackPortfolio.settings.siteTitle,
    template: "%s | Muskan Kumari",
  },
  description: fallbackPortfolio.settings.metaDescription,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: fallbackPortfolio.profile.name,
    title: fallbackPortfolio.settings.siteTitle,
    description: fallbackPortfolio.settings.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: fallbackPortfolio.settings.siteTitle,
    description: fallbackPortfolio.settings.metaDescription,
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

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
