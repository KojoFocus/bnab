import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectGrid from "@/components/ProjectGrid";
import ServiceGrid from "@/components/ServiceGrid";
import { lineBySlug, projectsForLine } from "@/components/content";

/* Shared body for /technology, /construction and /port-services. Each route
   is its own folder so the paths stay literal — a root-level dynamic segment
   would swallow /about and /contact too. */
export default function LinePage({ slug }) {
  const line = lineBySlug(slug);
  const projects = projectsForLine(line.label);

  return (
    <>
      <PageHeader
        eyebrow={line.label}
        title={line.tagline}
        description={line.detail}
        image={line.photo}
      />

      <section className="section" id="services">
        <div className="container">
          <h2 className="section-title">
            {line.label === "Port Services" ? "What we handle" : "What we do"}
          </h2>
          {line.intro && <p className="section-lead">{line.intro}</p>}
          <ServiceGrid services={line.services} />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2 className="section-title">Selected {line.label} work</h2>
            <ProjectGrid items={projects} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container cta">
          <h2 className="cta__title">Start a {line.label.toLowerCase()} project</h2>
          <Link href="/contact" className="btn">
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
