import Link from "next/link";
import ProjectGrid from "@/components/ProjectGrid";
import { PROJECTS } from "@/components/content";

/* `limit` trims the homepage to one clean row set; /projects passes nothing
   and gets all twelve. */
export default function Projects({ limit }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">Our work</h2>
        <ProjectGrid items={items} />
        {limit && PROJECTS.length > limit && (
          <p className="section-more">
            <Link href="/projects" className="btn">
              View all {PROJECTS.length} projects
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
