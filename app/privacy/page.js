import { COMPANY } from "@/components/content";

export const metadata = {
  title: "Privacy",
  description:
    "What this website collects and what happens when you contact BNAB Ghana Ltd.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="prose__title">Privacy</h1>
        <p className="prose__date">Last updated December 2026</p>

        <h2>This website</h2>
        <p>
          You can read this whole site without telling us anything about
          yourself. It has no forms and no accounts, it sets no cookies, and it
          does not use analytics or advertising trackers. The company that hosts
          the site may keep routine server logs, which can include your IP
          address, to keep it running securely.
        </p>

        <h2>When you contact us</h2>
        <p>
          If you email or call, we will have the details you give us, such as
          your name, your number and what you need. We use them to reply to you
          and to deal with your enquiry.
        </p>

        <h2>Your rights</h2>
        <p>
          Under Ghana&apos;s Data Protection Act, 2012 (Act 843), you can ask
          what personal information we hold about you and ask us to correct it.
          Write to <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or to{" "}
          {COMPANY.legalName}, {COMPANY.postalLines.join(", ")}.
        </p>
      </div>
    </section>
  );
}
