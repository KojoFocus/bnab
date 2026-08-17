import { photo } from "@/components/content";

export default function ProjectGrid({ items }) {
  return (
    <div className="project-grid">
      {items.map((item) => (
        <article className="project" key={item.title}>
          <div className="project__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo(item.photo, 700)} alt="" loading="lazy" />
          </div>
          <p className="project__meta">
            {[item.category, item.location, item.year].filter(Boolean).join(" · ")}
          </p>
          <h3 className="project__title">{item.title}</h3>
          <p className="project__desc">{item.desc}</p>
        </article>
      ))}
    </div>
  );
}
