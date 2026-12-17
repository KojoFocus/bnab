import Link from "next/link";
import { PROJECTS, photo } from "@/components/content";

/* One row of three. /projects carries the full record. */
export default function Projects() {
  return (
    <section className="section section--stacked">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Our work</h2>
          <Link href="/projects" className="text-link">
            All projects
          </Link>
        </div>
        <div className="project-grid">
          {PROJECTS.slice(0, 3).map((item) => (
            <article className="project" key={item.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...photo(item.photos[0])} loading="lazy" />
              <h3 className="project__title">{item.title}</h3>
              <p className="project__meta">{item.client}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
