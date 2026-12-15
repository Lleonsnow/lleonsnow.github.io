"use client";

import { useEffect, useRef } from "react";
import styles from "./SiteCursor.module.css";

type Target = { glyph: string; word: string; caret?: boolean } | null;

const TAGGED: Record<string, Target> = {
  play: { glyph: "▶", word: "play" },
  zoom: { glyph: "⤢", word: "zoom" },
  replay: { glyph: "↻", word: "replay" },
};

const TYPE_MS = 45;
const HOLD_MS = 420;

function describe(el: Element | null): Target | "text" {
  if (!el) return null;
  if (el.closest("input, textarea, select, [contenteditable='true']")) return "text";
  const tagged = el.closest<HTMLElement>("[data-cursor]");
  if (tagged?.dataset.cursor && tagged.dataset.cursor in TAGGED) return TAGGED[tagged.dataset.cursor];
  const link = el.closest<HTMLAnchorElement>("a[href]");
  if (link) {
    const external = link.target === "_blank" || /^https?:/.test(link.getAttribute("href") ?? "");
    return external ? { glyph: "↗", word: "open ↗" } : { glyph: "", word: "open", caret: true };
  }
  if (el.closest("button, [role='button'], [role='menuitem']")) return { glyph: "", word: "click", caret: true };
  return null;
}

export function SiteCursor() {
  const sat = useRef<HTMLDivElement>(null);
  const glyph = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = sat.current;
    const glyphEl = glyph.current;
    const labelEl = label.current;
    if (!el || !glyphEl || !labelEl) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = document.documentElement;
    root.classList.add(styles.siteCursor);

    let x = -100;
    let y = -100;
    let raf = 0;
    let current: Target = null;
    let timers: number[] = [];

    const reset = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
      labelEl.textContent = "";
    };
    const place = () => {
      raf = 0;
      el.style.transform = `translate3d(${x + 14}px, ${y + 18}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!raf) raf = requestAnimationFrame(place);
      const found = describe(event.target as Element);
      if (found === "text") {
        el.dataset.hidden = "";
        return;
      }
      delete el.dataset.hidden;
      if (found?.word === current?.word) return;
      current = found;
      el.dataset.state = found ? (found.caret ? "caret" : "icon") : "idle";
      glyphEl.textContent = found?.glyph ?? "";
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      el.dataset.pressed = "";
      if (reduce || !current) return;
      reset();
      const word = current.word;
      [...word].forEach((_, i) =>
        timers.push(window.setTimeout(() => (labelEl.textContent = `${word.slice(0, i + 1)}▮`), i * TYPE_MS)),
      );
      timers.push(window.setTimeout(() => (labelEl.textContent = word), word.length * TYPE_MS));
      timers.push(window.setTimeout(() => (labelEl.textContent = ""), word.length * TYPE_MS + HOLD_MS));
    };
    const onUp = () => delete el.dataset.pressed;
    const onLeave = () => (el.dataset.hidden = "");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      reset();
      root.classList.remove(styles.siteCursor);
    };
  }, []);

  return (
    <div ref={sat} className={styles.sat} data-state="idle" data-hidden="" aria-hidden="true">
      <span className={styles.mark}>
        <span className={styles.cross} />
        <span ref={glyph} className={styles.glyph} />
        <span className={styles.caret} />
      </span>
      <span ref={label} className={styles.label} />
    </div>
  );
}
