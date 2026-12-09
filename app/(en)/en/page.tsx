import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: site.fullName + " — " + site.role,
  description: site.metaDescription,
});

export default function EnHomePage() {
  return <HomeView locale="en" />;
}
