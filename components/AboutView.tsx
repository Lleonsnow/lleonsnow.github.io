import { ContactStrip } from "@/components/ContactStrip";
import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import styles from "@/app/about/page.module.css";

export function AboutView({ locale }: { locale: Locale }) {
  const site = getSite(locale);

  return (
    <div className="page shell">
      <h1 className="pageTitle">{site.ui.about}</h1>
      <p className="lead">{site.bio}</p>

      <section aria-labelledby="about-strengths">
        <h2 id="about-strengths" className={styles.sectionHeading}>
          {site.ui.strengthsTitle}
        </h2>
        <ul className={styles.list}>
          {site.strengths.map((item) => (
            <li key={item.title} className={styles.strength}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemText}>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.block} aria-labelledby="about-experience">
        <h2 id="about-experience" className={styles.sectionHeading}>
          {site.ui.experience}
        </h2>
        <ol className={styles.timeline}>
          {site.experience.map((item) => (
            <li key={item.period + "-" + item.place} className={styles.timelineItem}>
              <p className={styles.period}>{item.period}</p>
              <h3 className={styles.place}>
                {item.place} <span>· {item.role}</span>
              </h3>
              <p className={styles.itemText}>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.block} aria-labelledby="about-stack">
        <h2 id="about-stack" className={styles.sectionHeading}>
          {site.ui.stack}
        </h2>
        <ul className={styles.stackList}>
          {site.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <ContactStrip locale={locale} />
    </div>
  );
}
