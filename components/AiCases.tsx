import Link from "next/link";
import { AudioSample, type AudioSampleData } from "@/components/AudioSample";
import { BotTerminal } from "@/components/BotTerminal";
import { CountUp } from "@/components/CountUp";
import { FlowGraph } from "@/components/FlowGraph";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectStage, type Screen } from "@/components/ProjectStage";
import type { SiteContent } from "@/content/site";
import styles from "./AiCases.module.css";

type Metric = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type CaseItem = {
  id?: string;
  kicker?: string;
  name: string;
  blurb: string;
  lead?: string;
  description?: string;
  metrics?: readonly Metric[];
  stack?: string;
  visual?: "terminal" | "graph";
  terminalTitle?: string;
  lines?: readonly string[];
  audio?: AudioSampleData;
  gallery?: readonly string[];
  screens?: readonly Screen[];
  points?: readonly { title: string; text: string }[];
  note?: string;
  url?: string | null;
};

type Props = {
  site: SiteContent;
  items?: readonly CaseItem[];
  compact?: boolean;
  moreHref?: string;
};

export function AiCases({
  site,
  items = site.cases,
  compact,
  moreHref,
}: Props) {
  return (
    <div className={styles.cases}>
      {items.map((item) => {
        const lead = item.lead ?? item.description;
        return (
          <article key={item.id ?? item.name} id={item.id} className={styles.case}>
            <div className={styles.inner}>
              <div
                className={
                  item.screens?.length
                    ? `${styles.grid} ${styles.solo}`
                    : styles.grid
                }
              >
                <div className={styles.copy}>
                  {item.kicker ? (
                    <p className={styles.kicker}>{item.kicker}</p>
                  ) : null}
                  <h3 className={styles.name}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.name}
                        {item.url.includes("github.com") ? null : (
                          <span className={styles.ext} aria-hidden="true">
                            ↗
                          </span>
                        )}
                      </a>
                    ) : (
                      item.name
                    )}
                  </h3>
                  <p className={styles.blurb}>{item.blurb}</p>
                  {compact || !lead ? null : (
                    <p className={styles.lead}>{lead}</p>
                  )}
                  {item.metrics?.length ? (
                    <div className={styles.metrics}>
                      {item.metrics.map((metric) => (
                        <div key={metric.label} className={styles.metric}>
                          <span className={styles.value}>
                            <CountUp
                              value={metric.value}
                              locale={site.locale}
                              prefix={metric.prefix}
                              decimals={metric.decimals}
                            />
                            {metric.suffix}
                          </span>
                          <span className={styles.label}>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {item.stack ? (
                    <p className={styles.stack}>{item.stack}</p>
                  ) : null}
                </div>
                {item.screens?.length ? null : (
                  <div className={styles.visual}>
                    {item.gallery?.length ? (
                      <ProjectGallery
                        images={
                          compact ? item.gallery.slice(0, 1) : item.gallery
                        }
                        label={`${item.name} screenshots`}
                        variant="showcase"
                      />
                    ) : item.visual === "terminal" ? (
                      <BotTerminal
                        title={item.terminalTitle}
                        lines={item.lines ?? []}
                        caption={site.ui.caseLog}
                        replayLabel={site.ui.caseReplay}
                      />
                    ) : item.visual === "graph" ? (
                      <FlowGraph lines={item.lines ?? []} />
                    ) : null}
                    {item.audio ? <AudioSample {...item.audio} /> : null}
                  </div>
                )}
              </div>

              {item.screens?.length ? (
                <div className={styles.stage}>
                  <ProjectStage
                    name={item.name}
                    screens={compact ? item.screens.slice(0, 1) : item.screens}
                    labels={site.ui.stage}
                    compact={compact}
                  />
                </div>
              ) : null}

              {compact ? null : (
                <>
                  {item.points?.length ? (
                    <ul className={styles.points}>
                      {item.points.map((point) => (
                        <li key={point.title} className={styles.point}>
                          <h4>{point.title}</h4>
                          <p>{point.text}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.note ? (
                    <p className={styles.note}>{item.note}</p>
                  ) : null}
                </>
              )}

              {compact && moreHref ? (
                <p className={styles.more}>
                  <Link href={item.id ? `${moreHref}#${item.id}` : moreHref}>{site.ui.caseMore} →</Link>
                </p>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
