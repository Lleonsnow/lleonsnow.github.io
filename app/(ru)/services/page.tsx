import type { Metadata } from "next";
import { ServicesView } from "@/components/ServicesView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("ru");

export const metadata: Metadata = buildPageMetadata({
  locale: "ru",
  path: "/services",
  title: site.ui.services,
  description: site.servicesDescription,
});

export default function ServicesPage() {
  return <ServicesView locale="ru" />;
}
