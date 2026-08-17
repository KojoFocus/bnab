import { CONTACT, CONTACT_INTRO } from "@/components/content";
import { IconClock, IconMail, IconPhone, IconPin } from "@/components/icons";

const ICONS = {
  mail: IconMail,
  phone: IconPhone,
  pin: IconPin,
  clock: IconClock,
};

export default function Contact({ showTitle = true }) {
  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        {showTitle && (
          <>
            <h2 className="section-title">{CONTACT_INTRO.title}</h2>
            <p className="section-lead">{CONTACT_INTRO.desc}</p>
          </>
        )}
        <div className="quick">
          {CONTACT.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div className="quick__item" key={item.title}>
                <span className="quick__icon">
                  <Icon />
                </span>
                <h3 className="quick__title">{item.title}</h3>
                <p className="quick__desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
