import Link from "next/link";
import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import styles from "./ServiceList.module.css";

export function ServiceList({ locale, compact }: { locale: Locale; compact?: boolean }) {
  const site = getSite(locale);
  const Title = compact ? "h3" : "h2";

  return (
    <ul className={styles.list}>
      {site.services.map((service) => (
        <li key={service.id} id={compact ? undefined : service.id} className={styles.item}>
          <Title className={styles.name}>{service.name}</Title>
          <p className={styles.text}>{service.text}</p>
          {compact ? null : (
            <ul className={styles.points}>
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {compact || !service.caseId ? null : (
            <p className={styles.case}>
              {site.ui.serviceCase}:{" "}
              <Link href={localizedPath(locale, "/projects") + "#" + service.caseId}>
                {service.caseName}
              </Link>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
