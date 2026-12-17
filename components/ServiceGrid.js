import Link from "next/link";

/* A row of short entries: title, one line, nothing else. Used for services,
   for the service lines on the homepage, and for the values on /about. */
export default function ServiceGrid({ items, heading: Heading = "h2" }) {
  return (
    <ul className="service-grid">
      {items.map((item) => (
        <li className="service" key={item.title}>
          <Heading className="service__title">
            {item.href ? <Link href={item.href}>{item.title}</Link> : item.title}
          </Heading>
          <p className="service__desc">{item.desc}</p>
        </li>
      ))}
    </ul>
  );
}
