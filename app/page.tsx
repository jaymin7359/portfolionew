import { Portfolio } from "@/components/portfolio";
import { description, profile } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Full-Stack Builder and AI Specialist",
    email: `mailto:${profile.email}`,
    telephone: "+917359300851",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    url: siteUrl(),
    sameAs: [profile.github, profile.linkedin],
    description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Portfolio />
    </>
  );
}
