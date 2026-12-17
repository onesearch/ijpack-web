import { legalMeta } from "@/data/legal";
import { siteUrl } from "@/lib/site";

// Structured data that tells search engines which company this site belongs to.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: legalMeta.brand,
  legalName: legalMeta.company,
  alternateName: ["아이제이팩", "대림아이제이팩", "IJPAK"],
  url: `${siteUrl}/`,
  logo: `${siteUrl}/assets/logo-primary.webp`,
  image: `${siteUrl}/assets/photos/og.jpg`,
  telephone: "+82-31-704-8701",
  foundingDate: "2021",
  address: [
    {
      "@type": "PostalAddress",
      name: "제1공장",
      addressCountry: "KR",
      addressRegion: "경기도",
      addressLocality: "안산시 상록구",
      streetAddress: "도금단지2길 13",
    },
    {
      "@type": "PostalAddress",
      name: "제2공장",
      addressCountry: "KR",
      addressRegion: "경기도",
      addressLocality: "화성시 비봉면",
      streetAddress: "양노남길 46-29",
    },
  ],
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
