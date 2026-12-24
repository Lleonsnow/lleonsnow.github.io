import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ContactTheme } from "@/components/ContactTheme";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { LocaleHtml } from "@/components/LocaleHtml";
import { PageTransition } from "@/components/PageTransition";
import { ScrollTop } from "@/components/ScrollTop";
import { SiteCursor } from "@/components/SiteCursor";
import { SiteMenu } from "@/components/SiteMenu";
import { SkipLink } from "@/components/SkipLink";
import { Snowfall } from "@/components/Snowfall";
import { Spotlight } from "@/components/Spotlight";
import { getSite } from "@/content/site";
import type { ReactNode } from "react";

const telegram = getSite("ru").telegram.url;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <CustomScrollbar />
      <Snowfall />
      <Spotlight />
      <LocaleHtml />
      <ContactTheme />
      <Header />
      <PageTransition>{children}</PageTransition>
      <Footer />
      <ScrollTop />
      <SiteCursor />
      <SiteMenu telegram={telegram} />
    </>
  );
}
