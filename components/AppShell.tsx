import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ContactTheme } from "@/components/ContactTheme";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { LocaleHtml } from "@/components/LocaleHtml";
import { PageTransition } from "@/components/PageTransition";
import { ScrollTop } from "@/components/ScrollTop";
import { SkipLink } from "@/components/SkipLink";
import { Spotlight } from "@/components/Spotlight";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <CustomScrollbar />
      <Spotlight />
      <LocaleHtml />
      <ContactTheme />
      <Header />
      <PageTransition>{children}</PageTransition>
      <Footer />
      <ScrollTop />
    </>
  );
}
