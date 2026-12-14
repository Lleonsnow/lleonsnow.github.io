"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./KeyCta.module.css";

type Props = {
  href: string;
  label: string;
};

export function KeyCta({ href, label }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [alpha, setAlpha] = useState(false);

  const checkAlpha = () => {
    const video = videoRef.current;
    const context = document.createElement("canvas").getContext("2d");
    if (!video || !context) return;
    context.drawImage(video, 0, 0, 8, 8);
    setAlpha(context.getImageData(0, 0, 1, 1).data[3] < 128);
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 2) checkAlpha();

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
        <img
          className={alpha ? styles.frame : styles.frame + " " + styles.show}
          src="/media/key/poster.webp"
          alt=""
          width={540}
          height={540}
        />
        <video
          ref={videoRef}
          className={alpha ? styles.frame + " " + styles.show : styles.frame}
          onLoadedData={checkAlpha}
          src="/media/key/key.webm"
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
