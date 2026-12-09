"use client";

import { usePathname } from "next/navigation";
import { getLocaleFromPath } from "@/lib/i18n";
import styles from "./SkipLink.module.css";

export function SkipLink() {
  const locale = getLocaleFromPath(usePathname());
  const label = locale === "en" ? "Skip to content" : "Перейти к содержимому";

  return (
    <a href="#main" className={styles.skip}>
      {label}
    </a>
  );
}
