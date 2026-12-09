import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import Link from "next/link";
import styles from "@/app/page.module.css";

export function ContactStrip({ locale }: { locale: Locale }) {
  const site = getSite(locale);

  return (
    <section className={styles.contactStrip} aria-label={site.ui.contact}>
      <p>{site.openTo}</p>
      <div className={styles.contactLinks}>
        <Link href={localizedPath(locale, "/contact")}>{site.ui.ctaContact}</Link>
        <a href={site.telegram.url} target="_blank" rel="noopener noreferrer">
          {site.telegram.handle}
        </a>
        <a href={site.github.url} target="_blank" rel="noopener noreferrer">
          {site.github.handle}
        </a>
      </div>
    </section>
  );
}
