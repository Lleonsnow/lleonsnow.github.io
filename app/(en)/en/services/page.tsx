import type { Metadata } from "next";
import { ServicesView } from "@/components/ServicesView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/services",
  title: site.ui.services,
  description: site.servicesDescription,
});

export default function EnServicesPage() {
  return <ServicesView locale="en" />;
}
