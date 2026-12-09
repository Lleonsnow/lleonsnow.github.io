import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: site.ui.contact,
  description: site.contactDescription,
});

export default function EnContactPage() {
  return <ContactView locale="en" />;
}
