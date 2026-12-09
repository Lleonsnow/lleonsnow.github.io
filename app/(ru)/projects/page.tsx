import type { Metadata } from "next";
import { ProjectsView } from "@/components/ProjectsView";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

const site = getSite("ru");

export const metadata: Metadata = buildPageMetadata({
  locale: "ru",
  path: "/projects",
  title: site.ui.projects,
  description: site.projectsDescription,
});

export default function ProjectsPage() {
  return <ProjectsView locale="ru" />;
}
