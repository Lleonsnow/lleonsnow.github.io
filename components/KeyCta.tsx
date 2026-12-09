"use client";

import { useEffect, useRef } from "react";
import styles from "./KeyCta.module.css";

type Props = {
  href: string;
  label: string;
};

export function KeyCta({ href, label }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;
    if (!video) return;

    const sync = () => {
      if (media.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        void video.play().catch(() => {});
      }
    };

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <a
      className={styles.wrap}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <span className={styles.stage}>
        <video
          ref={videoRef}
          className={styles.frame + " " + styles.show}
          src="/media/key/key.webm"
          poster="/media/key/poster.webp"
          width={540}
          height={540}
          muted
          loop
          playsInline
          autoPlay
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
