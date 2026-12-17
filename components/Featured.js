import ServiceGrid from "@/components/ServiceGrid";
import { LINES } from "@/components/content";

const items = LINES.map((line) => ({
  title: line.label,
  desc: line.tagline,
  href: `/${line.slug}`,
}));

export default function Featured() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">What we do</h2>
        <ServiceGrid items={items} heading="h3" />
      </div>
    </section>
  );
}
