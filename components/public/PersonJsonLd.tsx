import type { Profile } from "@/types/portfolio";

export function PersonJsonLd({ profile }: { profile: Profile }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const imageUrl = new URL(profile.imageUrl, siteUrl).toString();
  const sameAs = [profile.linkedinUrl, profile.githubUrl].filter((url) =>
    url.startsWith("https://"),
  );
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    image: imageUrl,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    sameAs,
  };
  const safeJson = JSON.stringify(person).replace(/</g, "\\u003c");

  return <script type="application/ld+json">{safeJson}</script>;
}
