import { ABOUT, STATS, VALUES } from "@/components/content";
import { iconFor } from "@/components/icons";

export default function About({ showTitle = true }) {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        {showTitle && <h2 className="section-title">{ABOUT.title}</h2>}

        <div className="about">
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>

        <dl className="stats">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat__value">{stat.value}</dt>
              <dd className="stat__label">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="values">
          {VALUES.map((value) => {
            const Icon = iconFor(value.icon);
            return (
              <div className="value" key={value.title}>
                <span className="value__icon">
                  <Icon />
                </span>
                <h3 className="value__title">{value.title}</h3>
                <p className="value__desc">{value.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
