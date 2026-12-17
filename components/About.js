import Link from "next/link";
import ServiceGrid from "@/components/ServiceGrid";
import { ABOUT, DIRECTION, STATS, VALUES } from "@/components/content";

function Stats() {
  return (
    <dl className="stats">
      {STATS.map((stat) => (
        <div className="stat" key={stat.label}>
          <dt className="stat__value">{stat.value}</dt>
          <dd className="stat__label">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Homepage version: one paragraph, the figures, and a way through. */
export function AboutSummary() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{ABOUT.title}</h2>
          <Link href="/about#leadership" className="text-link">
            Meet the leadership
          </Link>
        </div>
        <p className="lead">{ABOUT.paragraphs[0]}</p>
        <Stats />
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section className="section">
      <div className="container">
        <div className="columns">
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
        <Stats />
        <div className="columns">
          {DIRECTION.map((item) => (
            <div key={item.title}>
              <h2 className="service__title">{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <ServiceGrid items={VALUES} />
      </div>
    </section>
  );
}
