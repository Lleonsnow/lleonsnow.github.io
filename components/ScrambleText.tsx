"use client";

import { useEffect, useState } from "react";

const GLYPHS = "01<>/{}[]#$%&*+=_ЖЗЛФЦШЯ";
const DURATION = 1100;
const WINDOW = 7;

export function ScrambleText({ text }: { text: string }) {
  const [state, setState] = useState<{ p: number; frame: number } | null>(
    null,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      frame += 1;
      setState(p < 1 ? { p, frame } : null);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  if (state === null) return <>{text}</>;

  const settled = Math.floor(state.p * (text.length + WINDOW)) - WINDOW;

  return (
    <>
      <span aria-hidden="true">
        {Array.from(text, (ch, i) => {
          if (i < settled || ch === " ") return ch;
          if (i < settled + WINDOW) {
            return (
              <span key={i} style={{ position: "relative" }}>
                <span style={{ visibility: "hidden" }}>{ch}</span>
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    color: "var(--accent)",
                  }}
                >
                  {GLYPHS[(i * 7 + state.frame * 13) % GLYPHS.length]}
                </span>
              </span>
            );
          }
          return (
            <span key={i} style={{ opacity: 0 }}>
              {ch}
            </span>
          );
        })}
      </span>
      <span className="srOnly">{text}</span>
    </>
  );
}
