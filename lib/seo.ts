import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export const SITE_URL = "https://leonsnow.is-a.dev";
export const SITE_NAME = "Leon Snow";

export function absUrl(path: string): string {
  if (!path || path === "/") return SITE_URL + "/";
  return SITE_URL + (path.startsWith("/") ? path : "/" + path);
}

/** Build canonical + hreflang for a logical path like "/", "/about". */
export function localeAlternates(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  const ruPath = clean || "/";
  const enPath = clean ? "/en" + clean : "/en";
  const canonicalPath = locale === "en" ? enPath : ruPath;

  return {
    canonical: absUrl(canonicalPath),
    languages: {
      ru: absUrl(ruPath),
      en: absUrl(enPath),
      "x-default": absUrl(ruPath),
    },
  };
}

export function buildPageMetadata(input: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const alternates = localeAlternates(input.locale, input.path);
  const isHome = input.path === "/";

  const title = input.title
    ? isHome
      ? { absolute: input.title }
      : input.title
    : undefined;

  const ogTitle = input.title ?? SITE_NAME;

  return {
    title,
    description: input.description,
    alternates,
    openGraph: {
      type: input.path === "/about" ? "profile" : "website",
      locale: input.locale === "en" ? "en_US" : "ru_RU",
      url: alternates.canonical,
      siteName: SITE_NAME,
      title: ogTitle,
      description: input.description,
      images: [
        {
          url: absUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: input.description,
      images: [absUrl("/og.png")],
    },
  };
}
