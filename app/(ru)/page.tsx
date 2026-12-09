import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("ru");

export const metadata: Metadata = buildPageMetadata({
  locale: "ru",
  path: "/",
  title: site.fullName + " — " + site.role,
  description: site.metaDescription,
});

export default function HomePage() {
  return <HomeView locale="ru" />;
}
