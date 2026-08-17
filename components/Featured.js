"use client";

import Link from "next/link";
import { useState } from "react";
import ServiceGrid from "@/components/ServiceGrid";
import { LINES, photo } from "@/components/content";

export default function Featured() {
  const [active, setActive] = useState(0);
  const line = LINES[active];

  return (
    <section className="section" id="services">
      <div className="container">
        <h2 className="section-title">What we do</h2>

        <div className="tabs" role="group" aria-label="Service line">
          {LINES.map((entry, i) => (
            <button
              type="button"
              key={entry.label}
              aria-pressed={active === i}
              className={`tab${active === i ? " tab--active" : ""}`}
              onClick={() => setActive(i)}
            >
              {entry.label}
            </button>
          ))}
        </div>

        <Link href={`/${line.slug}`} className="card card--lead">
          <div className="card__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo(line.lead.photo, 1000)} alt="" />
          </div>
          <div className="card__body">
            <h3 className="card__title">{line.lead.title}</h3>
            <p className="card__sub">{line.lead.sub}</p>
            <span className="btn">Learn more</span>
          </div>
        </Link>

        {/* Every service in the line, each deep-linking into its line page. */}
        <ServiceGrid services={line.services} linkTo={`/${line.slug}`} />
      </div>
    </section>
  );
}
