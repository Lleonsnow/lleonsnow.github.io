import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { ProfileJsonLd } from "@/components/JsonLd";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: site.ui.about,
  description: site.aboutDescription,
});

export default function EnAboutPage() {
  return (
    <>
      <ProfileJsonLd site={site} locale="en" />
      <AboutView locale="en" />
    </>
  );
}
