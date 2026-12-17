import { photo } from "@/components/content";

export default function PhotoStrip({ photos, caption }) {
  return (
    <figure className="strip">
      <div className={`strip__grid strip__grid--${photos.length}`}>
        {photos.map((key) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} {...photo(key)} loading="lazy" />
        ))}
      </div>
      {caption && <figcaption className="strip__caption">{caption}</figcaption>}
    </figure>
  );
}
