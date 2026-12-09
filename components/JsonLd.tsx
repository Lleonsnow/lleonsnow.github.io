import { SITE_URL, absUrl } from "@/lib/seo";
import type { SiteContent } from "@/content/site";

export function JsonLd({ site }: { site: SiteContent }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": SITE_URL + "/#person",
        name: site.fullName,
        url: SITE_URL + "/",
        jobTitle: site.role,
        knowsAbout: [...site.stack],
        sameAs: [site.github.url, site.telegram.url],
        image: absUrl("/og.png"),
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        name: site.fullName,
        url: SITE_URL + "/",
        inLanguage: ["ru", "en"],
        publisher: { "@id": SITE_URL + "/#person" },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProfileJsonLd({ site, locale }: { site: SiteContent; locale: "ru" | "en" }) {
  const path = locale === "en" ? "/en/about" : "/about";
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absUrl(path) + "#profile",
    url: absUrl(path),
    name: site.ui.about + " · " + site.fullName,
    mainEntity: { "@id": SITE_URL + "/#person" },
    isPartOf: { "@id": SITE_URL + "/#website" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
