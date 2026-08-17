import { photo } from "@/components/content";

/* Interior-page header. Same photo-column idea as the homepage hero but
   shorter and static — one slide, no carousel. */
export default function PageHeader({ eyebrow, title, description, image }) {
  return (
    <section className="page-header">
      {image && (
        <div className="page-header__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo(image, 1400)} alt="" />
          <div className="page-header__feather" />
        </div>
      )}
      <div className="page-header__content">
        <div className="page-header__info">
          {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
          <h1 className="page-header__title">{title}</h1>
          {description && (
            <p className="page-header__desc">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
