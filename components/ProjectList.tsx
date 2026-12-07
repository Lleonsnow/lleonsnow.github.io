import { ProjectGallery } from "@/components/ProjectGallery";
import styles from "./ProjectList.module.css";

type Project = {
  name: string;
  blurb: string;
  stack?: string;
  description?: string;
  url: string | null;
  gallery?: readonly string[];
  mockupNote?: boolean;
};

type Props = {
  projects: readonly Project[];
  compact?: boolean;
  grid?: boolean;
  showGallery?: boolean;
  galleryNote?: string;
  mockupNote?: string;
};

export function ProjectList({
  projects,
  compact,
  grid,
  showGallery,
  galleryNote,
  mockupNote,
}: Props) {
  return (
    <ul
      className={[styles.list, compact && styles.compact, grid && styles.grid]
        .filter(Boolean)
        .join(" ")}
    >
      {projects.map((project) => (
        <li key={project.name} className={styles.item}>
          <h3 className={styles.name}>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.name}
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
        </li>
      ))}
    </ul>
  );
}
