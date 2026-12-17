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
        image="odawnaAerialCircle"
      />

      <section className="section">
        <div className="container contact-detail">
          <div>
            <h2 className="contact-detail__title">Office</h2>
            <address className="contact-detail__address">
              {COMPANY.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <h2 className="contact-detail__title">Post</h2>
            <address className="contact-detail__address">
              {COMPANY.postalLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="contact-detail__title">Email</h2>
            <p className="contact-detail__line contact-detail__line--muted">
              Sales
            </p>
            <p className="contact-detail__line">
              <a href={`mailto:${COMPANY.salesEmail}`}>{COMPANY.salesEmail}</a>
            </p>
            <p className="contact-detail__line contact-detail__line--muted">
              General, accounts and support
            </p>
            <p className="contact-detail__line">
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
          </div>
          <div>
            <h2 className="contact-detail__title">Phone</h2>
            {COMPANY.phones.map((num) => (
              <p className="contact-detail__line" key={num}>
                <a href={`tel:${num.replace(/\s/g, "")}`}>{num}</a>
              </p>
            ))}
          </div>
          <div>
            <h2 className="contact-detail__title">Hours</h2>
            <p className="contact-detail__line">
              Monday to Friday
              <br />
              {COMPANY.hoursWeekday}
            </p>
            <p className="contact-detail__line contact-detail__line--muted">
              Saturday and Sunday
              <br />
              {COMPANY.hoursWeekend}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
