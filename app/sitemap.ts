import type { MetadataRoute } from "next";
import { SITE_URL, absUrl } from "@/lib/seo";

export const dynamic = "force-static";

const paths = ["/", "/about", "/projects", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-09T00:00:00.000Z");
  return paths.flatMap((path) => {
    const ru = path === "/" ? "/" : path;
    const en = path === "/" ? "/en" : "/en" + path;
    return [
      {
        url: absUrl(ru),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: path === "/" ? 1 : 0.8,
        alternates: {
          languages: {
            ru: absUrl(ru),
            en: absUrl(en),
            "x-default": absUrl(ru),
          },
        },
      },
      {
        url: absUrl(en),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: path === "/" ? 0.9 : 0.7,
        alternates: {
          languages: {
            ru: absUrl(ru),
            en: absUrl(en),
            "x-default": absUrl(ru),
          },
        },
      },
    ];
  });
}
