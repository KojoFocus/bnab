import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import { LINES, PROJECTS, projectsForLine } from "@/components/content";

export const metadata = {
  title: "Projects",
  description:
    "Selected work across BNAB's technology and construction lines.",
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
          control would be more chrome than the content needs. */}
      {LINES.map((line) => {
        const items = projectsForLine(line.label);
        if (items.length === 0) return null;
        return (
          <section className="section" key={line.label}>
            <div className="container">
              <h2 className="section-title">{line.label}</h2>
              <ProjectGrid items={items} />
            </div>
          </section>
        );
      })}
    </>
  );
}
