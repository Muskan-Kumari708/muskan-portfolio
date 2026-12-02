import type { Profile } from "@/types/portfolio";

export function PersonJsonLd({ profile }: { profile: Profile }) {
  const sameAs = [profile.linkedinUrl, profile.githubUrl].filter((url) =>
    url.startsWith("https://"),
  );
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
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
