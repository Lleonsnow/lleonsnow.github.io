"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./AiCases.module.css";

type Props = {
  title?: string;
  lines: readonly string[];
  caption: string;
  replayLabel: string;
};

const CHAR_MS = 16;
const LINE_MS = 380;

function tone(line: string) {
  if (line.startsWith("$")) return styles.lPrompt;
  if (line.startsWith("−")) return styles.lCut;
  if (line.startsWith("✓")) return styles.lOk;
  return "";
}

export function BotTerminal({ title = "ai-job-apply", lines, caption, replayLabel }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [pos, setPos] = useState({ line: lines.length, char: 0 });

  const run = useCallback(() => {
    window.clearTimeout(timer.current);
    let line = 0;
    let char = 0;
    setPos({ line, char });
    const step = () => {
      if (line >= lines.length) return;
      if (char < lines[line].length) {
        char += 1;
        setPos({ line, char });
        timer.current = window.setTimeout(step, CHAR_MS);
      } else {
        line += 1;
        char = 0;
        setPos({ line, char });
        timer.current = window.setTimeout(step, LINE_MS);
      }
    };
    timer.current = window.setTimeout(step, LINE_MS);
  }, [lines]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raf = requestAnimationFrame(() => setPos({ line: 0, char: 0 }));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer.current);
    };
  }, [run]);

  const done = pos.line >= lines.length;

  return (
    <div ref={ref} className={styles.terminal}>
      <div className={styles.termBar}>
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className={styles.termTitle}>{title} · {caption}</span>
        <button type="button" className={styles.replay} onClick={run} data-cursor="replay">
          ↻ {replayLabel}
        </button>
      </div>
      <div className={styles.termBody} aria-hidden="true">
        {lines.map((line, i) => {
          const active = i === pos.line;
          const visible = i < pos.line || active;
          return (
            <div
              key={line}
              className={`${styles.termLine} ${tone(line)}`}
              style={{ visibility: visible ? "visible" : "hidden" }}
            >
              {active ? line.slice(0, pos.char) : line}
              {active && (
                <>
                  <span className={styles.caret} />
                  <span style={{ visibility: "hidden" }}>{line.slice(pos.char)}</span>
                </>
              )}
            </div>
          );
        })}
        <div
          className={styles.termLine}
          style={{ visibility: done ? "visible" : "hidden" }}
        >
          <span className={styles.lPrompt}>$ </span>
          <span className={styles.caret} />
        </div>
      </div>
      <ul className="srOnly">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
