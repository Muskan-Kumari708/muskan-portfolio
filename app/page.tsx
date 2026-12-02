import type { Metadata } from "next";
import { PublicPortfolio } from "@/components/public/PublicPortfolio";
import { fallbackPortfolio } from "@/lib/data";

export function generateMetadata(): Metadata {
  const { profile, settings } = fallbackPortfolio;
  const image = settings.ogImageUrl || profile.imageUrl;

  return {
    title: { absolute: settings.siteTitle },
    description: settings.metaDescription,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: profile.name,
      title: settings.siteTitle,
      description: settings.metaDescription,
      images: image ? [{ url: image, alt: profile.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.siteTitle,
      description: settings.metaDescription,
      images: image ? [image] : undefined,
    },
  };
}

export default function HomePage() {
  return <PublicPortfolio data={fallbackPortfolio} />;
}
