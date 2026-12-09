"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./PageTransition.module.css";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (pathname === pathRef.current) return;
    pathRef.current = pathname;
    const target = window.location.hash
      ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    setTick((n) => n + 1);
  }, [pathname]);

  return (
    <main id="main" className={styles.main} tabIndex={-1}>
      <div key={pathname + "-" + tick} className={styles.stage}>
        {children}
      </div>
    </main>
  );
}
