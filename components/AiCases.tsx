import Link from "next/link";
import { BotTerminal } from "@/components/BotTerminal";
import { CountUp } from "@/components/CountUp";
import { FlowGraph } from "@/components/FlowGraph";
import type { SiteContent } from "@/content/site";
import styles from "./AiCases.module.css";

type Props = {
  site: SiteContent;
  compact?: boolean;
  moreHref?: string;
};

type Metric = {
  value: number;
  label: string;
  prefix?: string;
  decimals?: number;
};

export function AiCases({ site, compact, moreHref }: Props) {
  return (
    <div className={styles.cases}>
      {site.cases.map((item) => (
        <article key={item.id} className={styles.case}>
          <div className={styles.inner}>
            <div className={styles.grid}>
              <div className={styles.copy}>
                <p className={styles.kicker}>{item.kicker}</p>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.blurb}>{item.blurb}</p>
                {compact ? null : <p className={styles.lead}>{item.lead}</p>}
                <div className={styles.metrics}>
                  {item.metrics.map((metric: Metric) => (
                    <div key={metric.label} className={styles.metric}>
                      <span className={styles.value}>
                        <CountUp
                          value={metric.value}
                          locale={site.locale}
                          prefix={metric.prefix}
                          decimals={metric.decimals}
                        />
                      </span>
                      <span className={styles.label}>{metric.label}</span>
                    </div>
                  ))}
                </div>
                <p className={styles.stack}>{item.stack}</p>
              </div>
              <div className={styles.visual}>
                {item.visual === "terminal" ? (
                  <BotTerminal
                    lines={item.lines}
                    caption={site.ui.caseLog}
                    replayLabel={site.ui.caseReplay}
                  />
                ) : (
                  <FlowGraph lines={item.lines} />
                )}
              </div>
            </div>

            {compact ? null : (
              <>
                <ul className={styles.points}>
                  {item.points.map((point) => (
                    <li key={point.title} className={styles.point}>
                      <h4>{point.title}</h4>
                      <p>{point.text}</p>
                    </li>
                  ))}
                </ul>
                <p className={styles.note}>{item.note}</p>
              </>
            )}

            {compact && moreHref ? (
              <p className={styles.more}>
                <Link href={moreHref}>{site.ui.caseMore} →</Link>
              </p>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
