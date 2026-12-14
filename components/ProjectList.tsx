import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectStage, type Screen } from "@/components/ProjectStage";
import type { ComponentProps } from "react";
import styles from "./ProjectList.module.css";

type Project = {
  id?: string;
  name: string;
  blurb: string;
  stack?: string;
  description?: string;
  url: string | null;
  gallery?: readonly string[];
  screens?: readonly Screen[];
  mockupNote?: boolean;
};

type Props = {
  projects: readonly Project[];
  compact?: boolean;
  grid?: boolean;
  showGallery?: boolean;
  galleryNote?: string;
  mockupNote?: string;
  stageLabels?: ComponentProps<typeof ProjectStage>["labels"];
};

export function ProjectList({
  projects,
  compact,
  grid,
  showGallery,
  galleryNote,
  mockupNote,
  stageLabels,
}: Props) {
  return (
    <ul
      className={[styles.list, compact && styles.compact, grid && styles.grid]
        .filter(Boolean)
        .join(" ")}
    >
      {projects.map((project) => (
        <li
          key={project.name}
          id={project.id}
          className={[styles.item, stageLabels && project.screens?.length && styles.wide]
            .filter(Boolean)
            .join(" ")}
        >
          <h3 className={styles.name}>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.name}
                {project.url.includes("github.com") ? null : (
                  <span className={styles.ext} aria-hidden="true">
                    ↗
                  </span>
                )}
              </a>
            ) : (
              project.name
            )}
          </h3>
          <p className={styles.blurb}>{project.blurb}</p>
          {project.stack ? <p className={styles.stack}>{project.stack}</p> : null}
          {project.description ? (
            <p className={styles.desc}>{project.description}</p>
          ) : null}
          {mockupNote && project.mockupNote ? (
            <p className={styles.mockupNote}>{mockupNote}</p>
          ) : null}
          {showGallery && project.gallery?.length ? (
            <ProjectGallery
              images={project.gallery}
              label={`${project.name} screenshots`}
              note={galleryNote}
            />
          ) : null}
          {stageLabels && project.screens?.length ? (
            <div className={styles.stage}>
              <ProjectStage name={project.name} screens={project.screens} labels={stageLabels} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
