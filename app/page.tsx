// Renders the public portfolio and its Person structured data.
import type { Metadata } from "next";
import { PublicPortfolio } from "@/components/public/PublicPortfolio";
import { PersonJsonLd } from "@/components/public/PersonJsonLd";
import { getPortfolioData } from "@/lib/portfolio-data";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, settings } = await getPortfolioData();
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
      url: "/",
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

export default async function HomePage() {
  const portfolio = await getPortfolioData();

  return (
    <>
      <PublicPortfolio data={portfolio} />
      <PersonJsonLd profile={portfolio.profile} />
    </>
  );
}
