"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ProjectStage.module.css";

export type Screen = {
  label: string;
  desktop?: readonly string[];
  mobile?: readonly string[];
};

type Props = {
  name: string;
  screens: readonly Screen[];
  labels: { expand: string; collapse: string; desktop: string; phone: string; prev: string; next: string };
  compact?: boolean;
};

function Shot({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);

  return (
    <span className={loaded ? `${styles.shot} ${styles.loaded}` : styles.shot}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}

export function ProjectStage({ name, screens, labels, compact }: Props) {
  const [tab, setTab] = useState(0);
  const [slide, setSlide] = useState(0);
  const [full, setFull] = useState(false);
  const [view, setView] = useState<"desktop" | "phone">("phone");
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const screen = screens[tab];
  const slides = screen.mobile ?? [];
  const hasDesktop = Boolean(screen.desktop?.length);
  const hasPhone = !compact && slides.length > 0;

  const goSlide = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track || slides.length === 0) return;
      const i = Math.max(0, Math.min(slides.length - 1, next));
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    },
    [slides.length],
  );

  const pick = (i: number) => {
    setTab(i);
    setSlide(0);
    windowRef.current?.scrollTo({ top: 0 });
    trackRef.current?.scrollTo({ left: 0 });
  };

  useEffect(() => {
    if (!full) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFull(false);
      if (event.key === "ArrowRight") goSlide(slide + 1);
      if (event.key === "ArrowLeft") goSlide(slide - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full, slide, goSlide]);

  useEffect(() => {
    if (!full) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      window.scrollTo({ top: scrollRef.current, behavior: "instant" });
    };
  }, [full]);

  const toggleFull = () => {
    if (!full) scrollRef.current = window.scrollY;
    setFull(!full);
  };

  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setSlide(Math.round(track.scrollLeft / track.clientWidth));
  };

  const classes = [
    styles.stage,
    full && styles.full,
    compact && styles.compact,
    hasPhone && styles.withPhone,
    view === "desktop" ? styles.showDesktop : styles.showPhone,
    !hasDesktop && styles.phoneOnly,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className={styles.bar}>
        {screens.length > 1 ? (
          <div className={styles.tabs} role="tablist" aria-label={name}>
            {screens.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={i === tab}
                className={i === tab ? `${styles.tab} ${styles.active}` : styles.tab}
                onClick={() => pick(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
        ) : (
          <span className={styles.single}>{screen.label}</span>
        )}
        <div className={styles.tools}>
          {hasPhone && hasDesktop ? (
            <div className={styles.toggle}>
              <button
                type="button"
                aria-pressed={view === "desktop"}
                onClick={() => setView("desktop")}
              >
                {labels.desktop}
              </button>
              <button
                type="button"
                aria-pressed={view === "phone"}
                onClick={() => setView("phone")}
              >
                {labels.phone}
              </button>
            </div>
          ) : null}
          <button type="button" className={styles.expand} onClick={toggleFull}>
            {full ? labels.collapse : labels.expand}
          </button>
        </div>
      </div>

      <div className={styles.body}>
        {hasDesktop ? (
          <div className={styles.browser}>
            <div className={styles.chrome} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{screen.label}</span>
            </div>
            <div ref={windowRef} className={styles.window} tabIndex={0} role="region" aria-label={`${name}: ${screen.label}`}>
              {screen.desktop!.map((src) => (
                <Shot key={src} src={src} alt={`${name} — ${screen.label}`} />
              ))}
            </div>
          </div>
        ) : null}

        {hasPhone ? (
          <div className={styles.phoneCol}>
            <div className={styles.phone}>
              <div
                ref={trackRef}
                className={styles.track}
                onScroll={onTrackScroll}
                tabIndex={0}
                role="region"
                aria-label={`${name}: ${screen.label}, ${labels.phone}`}
              >
                {slides.map((src) => (
                  <div key={src} className={styles.slide}>
                    <Shot src={src} alt={`${name} — ${screen.label}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.pager}>
              <button
                type="button"
                onClick={() => goSlide(slide - 1)}
                disabled={slide === 0}
                aria-label={labels.prev}
              >
                ‹
              </button>
              <span aria-live="polite">
                {slide + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={() => goSlide(slide + 1)}
                disabled={slide >= slides.length - 1}
                aria-label={labels.next}
              >
                ›
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
