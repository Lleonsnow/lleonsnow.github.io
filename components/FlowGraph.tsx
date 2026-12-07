import type { CSSProperties } from "react";
import styles from "./AiCases.module.css";

export function FlowGraph({ lines }: { lines: readonly string[] }) {
  return (
    <div className={styles.graph}>
      {lines.map((line, i) => {
        const [title, sub] = line.split("|");
        const vars = { "--i": i } as CSSProperties;
        return (
          <div key={line} className={styles.nodeWrap}>
            {i > 0 ? (
              <span className={styles.edge} style={vars} aria-hidden="true">
                <span className={styles.packet} />
              </span>
            ) : null}
            <div
              className={
                i === lines.length - 1
                  ? `${styles.node} ${styles.nodeLast}`
                  : styles.node
              }
              style={vars}
            >
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
