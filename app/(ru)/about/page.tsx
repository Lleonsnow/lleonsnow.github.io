import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { ProfileJsonLd } from "@/components/JsonLd";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("ru");

export const metadata: Metadata = buildPageMetadata({
  locale: "ru",
  path: "/about",
  title: site.ui.about,
  description: site.aboutDescription,
});

export default function AboutPage() {
  return (
    <>
      <ProfileJsonLd site={site} locale="ru" />
      <AboutView locale="ru" />
    </>
  );
}
