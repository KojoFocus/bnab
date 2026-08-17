import { slugify } from "@/components/content";
import { iconFor } from "@/components/icons";

/* Every service in a line, as icon cards. Ids are slugged so the header
   dropdown can deep-link to an individual service. */
export default function ServiceGrid({ services, linkTo }) {
  return (
    <div className="service-grid">
      {services.map((service) => {
        const Icon = iconFor(service.icon);
        const id = slugify(service.title);
        const body = (
          <>
            <span className="service__icon">
              <Icon />
            </span>
            <h3 className="service__title">{service.title}</h3>
            <p className="service__desc">{service.desc}</p>
          </>
        );

        return linkTo ? (
          <a href={`${linkTo}#${id}`} className="service" key={service.title}>
            {body}
          </a>
        ) : (
          <div className="service" id={id} key={service.title}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
