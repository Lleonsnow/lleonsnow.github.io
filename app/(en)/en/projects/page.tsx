import type { Metadata } from "next";
import { ProjectsView } from "@/components/ProjectsView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/projects",
  title: site.ui.projects,
  description: site.projectsDescription,
});

export default function EnProjectsPage() {
  return <ProjectsView locale="en" />;
}
