import type { Metadata } from "next";
import { IBM_Plex_Sans, Syne } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { JsonLd } from "@/components/JsonLd";
import { getSite } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import "../../globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const ibm = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm",
  display: "swap",
});

const site = getSite("en");

export const metadata: Metadata = {
  ...buildPageMetadata({
    locale: "en",
    path: "/",
    title: site.fullName + " — " + site.role,
    description: site.metaDescription,
  }),
  title: {
    default: site.fullName + " — " + site.role,
    template: "%s · " + site.fullName,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function EnRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={syne.variable + " " + ibm.variable}>
      <body>
        <JsonLd site={site} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
