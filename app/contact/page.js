import Contact from "@/components/Contact";
import PageHeader from "@/components/PageHeader";
import { COMPANY, CONTACT_INTRO } from "@/components/content";

export const metadata = {
  title: "Contact",
  description: `Reach BNAB Ghana Ltd at ${COMPANY.email} or ${COMPANY.phones[0]}, Adjiringanor, Accra.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={CONTACT_INTRO.title}
        description={CONTACT_INTRO.desc}
        image="laptop"
      />

      <Contact showTitle={false} />

      <section className="section section--alt">
        <div className="container contact-detail">
          <div>
            <h2 className="contact-detail__title">Office</h2>
            <address className="contact-detail__address">
              {COMPANY.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="contact-detail__title">Direct</h2>
            <p className="contact-detail__line">
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
            {COMPANY.phones.map((num) => (
              <p className="contact-detail__line" key={num}>
                <a href={`tel:${num.replace(/\s/g, "")}`}>{num}</a>
              </p>
            ))}
          </div>
          <div>
            <h2 className="contact-detail__title">Hours</h2>
            <p className="contact-detail__line">
              Monday to Friday, {COMPANY.hoursWeekday}
            </p>
            <p className="contact-detail__line contact-detail__line--muted">
              Saturday and Sunday, {COMPANY.hoursWeekend.toLowerCase()}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
