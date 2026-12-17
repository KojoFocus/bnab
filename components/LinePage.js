import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceGrid from "@/components/ServiceGrid";
import { lineBySlug } from "@/components/content";

/* Shared body for the four service-line pages. Each route is its own folder
   so the paths stay literal — a root-level dynamic segment would swallow
   /about and /contact too. */
export default function LinePage({ slug, children }) {
  const line = lineBySlug(slug);

  return (
    <>
      <PageHeader
        eyebrow={line.label}
        title={line.tagline}
        description={line.detail}
        image={line.photo}
      />

      <section className="section">
        <div className="container">
          <p className="lead">{line.intro}</p>
          <ServiceGrid items={line.services} />
        </div>
      </section>

      {children}

      <section className="section section--alt">
        <div className="container cta">
          <h2 className="cta__title">{line.cta}</h2>
          <Link href="/contact" className="btn">
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
