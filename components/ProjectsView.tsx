import { AiCases } from "@/components/AiCases";
import { ContactStrip } from "@/components/ContactStrip";
import { ProjectList } from "@/components/ProjectList";
import { getSite } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import styles from "@/app/projects/page.module.css";

export function ProjectsView({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const showcased = site.featured.filter((p) => "screens" in p);
  const others = site.featured.filter((p) => !("screens" in p));

  return (
    <div className="page shell">
      <h1 className="pageTitle">{site.ui.projects}</h1>
      <p className="lead">{site.ui.projectsLead}</p>

      <section className={styles.blockCases} aria-labelledby="ai-projects">
        <h2 id="ai-projects" className={styles.titleFeatured}>
          {site.ui.cases}
        </h2>
        <AiCases site={site} />
      </section>

      <section className={styles.blockFeatured} aria-labelledby="featured-projects">
        <h2 id="featured-projects" className={styles.titleFeatured}>
          {site.ui.featuredShort}
        </h2>
        <AiCases site={site} items={showcased} />
        <div className={styles.others}>
          <ProjectList projects={others} grid mockupNote={site.ui.mockupNote} />
        </div>
      </section>

      <section className={styles.blockMore} aria-labelledby="more-projects">
        <h2 id="more-projects" className={styles.titleMore}>
          {site.ui.more}
        </h2>
        <ProjectList projects={site.more} compact grid stageLabels={site.ui.stage} />
      </section>

      <ContactStrip locale={locale} />
    </div>
  );
}
