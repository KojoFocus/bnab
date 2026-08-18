import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import { LINES, PROJECTS, projectsForLine } from "@/components/content";

export const metadata = {
  title: "Projects",
  description: "Selected work across BNAB's technology and construction lines.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Our work"
        description={`${PROJECTS.length} projects across our service lines.`}
        image="concrete"
      />

      {/* Grouped by line rather than filtered — there are twelve, so a filter
          control would be more chrome than the content needs. Group heads are
          left-aligned so they read as dividers under the page title rather
          than competing with it. */}
      {LINES.map((line, i) => {
        const items = projectsForLine(line.label);
        if (items.length === 0) return null;
        return (
          <section
            className={`section${i > 0 ? " section--stacked" : ""}`}
            key={line.label}
          >
            <div className="container">
              <div className="section-head">
                <h2 className="section-head__title">{line.label}</h2>
                <span className="section-head__count">
                  {items.length} {items.length === 1 ? "project" : "projects"}
                </span>
              </div>
              <ProjectGrid items={items} />
            </div>
          </section>
        );
      })}
    </>
  );
}
