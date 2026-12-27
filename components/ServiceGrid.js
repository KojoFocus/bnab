import Link from "next/link";
import { photo } from "@/components/content";

/* A row of short entries: title, one line, nothing else. Used for services,
   for the service lines on the homepage, and for the values on /about.
   An entry with a `photo` leads with it, laid out like the project tiles. */
export default function ServiceGrid({ items, heading: Heading = "h2" }) {
  return (
    <ul className="service-grid">
      {items.map((item) => (
        <li
          className={`service${item.photo ? " service--photo" : ""}`}
          key={item.title}
        >
          {item.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img {...photo(item.photo)} alt="" loading="lazy" />
          )}
          <Heading className="service__title">
            {item.href ? <Link href={item.href}>{item.title}</Link> : item.title}
          </Heading>
          <p className="service__desc">{item.desc}</p>
        </li>
      ))}
    </ul>
  );
}
