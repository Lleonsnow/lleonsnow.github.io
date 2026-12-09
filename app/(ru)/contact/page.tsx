import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("ru");

export const metadata: Metadata = buildPageMetadata({
  locale: "ru",
  path: "/contact",
  title: site.ui.contact,
  description: site.contactDescription,
});

export default function ContactPage() {
  return <ContactView locale="ru" />;
}
