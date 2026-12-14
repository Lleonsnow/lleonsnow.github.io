import { ContactStrip } from "@/components/ContactStrip";
import { ServiceList } from "@/components/ServiceList";
import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import home from "@/app/page.module.css";
import styles from "@/app/about/page.module.css";

export function ServicesView({ locale }: { locale: Locale }) {
  const site = getSite(locale);

  return (
    <div className="page shell">
      <h1 className="pageTitle">{site.ui.services}</h1>
      <p className="lead">{site.ui.servicesLead}</p>

      <ServiceList locale={locale} />

      <p className={home.moreLink}>
        <a href={site.telegram.url} target="_blank" rel="noopener noreferrer">
          {site.ui.askPrice}
        </a>
      </p>

      <section className={styles.block} aria-labelledby="services-steps">
        <h2 id="services-steps" className={styles.sectionHeading}>
          {site.ui.steps}
        </h2>
        <ol className={styles.list}>
          {site.steps.map((item) => (
            <li key={item.title} className={styles.strength}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemText}>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ContactStrip locale={locale} />
    </div>
  );
}
