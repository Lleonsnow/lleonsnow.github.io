import type { CSSProperties } from "react";
import styles from "./Snowfall.module.css";

const COUNT = 44;

// Phase comes from the wall clock, so the snow continues in place after the full reload between / and /en.
// The site is a static export, so the winter check (December to February) also runs in the browser.
const SYNC = `{const s=document.currentScript.parentElement,d=new Date();if((d.getMonth()+1)%12<3){s.style.setProperty("--now",d/1000%86400+"s");s.dataset.winter=""}}`;

const rand = (i: number, salt: number) => {
  const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const flakes = Array.from({ length: COUNT }, (_, i) => {
  const star = i % 5 < 2;
  const depth = rand(i, 1);
  return {
    star,
    vars: {
      "--x": `${(((i + rand(i, 2)) / COUNT) * 100).toFixed(1)}%`,
      "--size": `${(star ? 13 + depth * 9 : 3 + depth * 5).toFixed(1)}px`,
      "--alpha": (0.16 + depth * 0.36).toFixed(2),
      "--fall": `${(34 - depth * 16 + rand(i, 3) * 4).toFixed(1)}s`,
      "--sway": `${(5 + rand(i, 4) * 5).toFixed(1)}s`,
      "--drift": `${(6 + rand(i, 5) * 16).toFixed(0)}px`,
      "--phase": `${(rand(i, 6) * 40).toFixed(1)}s`,
    } as CSSProperties,
  };
});

export function Snowfall() {
  return (
    <div className={styles.snow} aria-hidden="true" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: SYNC }} />
      {flakes.map(({ star, vars }, i) => (
        <i key={i} className={star ? styles.star : styles.ball} style={vars} />
      ))}
    </div>
  );
}
