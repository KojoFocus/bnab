import Link from "next/link";
import Brand from "@/components/Brand";
import { COMPANY, FOOTER_COLUMNS } from "@/components/content";
import {
  IconFacebook,
  IconGlobe,
  IconInstagram,
  IconLinkedIn,
  IconX,
} from "@/components/icons";

const SOCIAL = [
  { label: "LinkedIn", Icon: IconLinkedIn },
  { label: "Facebook", Icon: IconFacebook },
  { label: "Instagram", Icon: IconInstagram },
  { label: "X", Icon: IconX },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <Brand size="footer" withName />
        <p className="site-footer__tagline">
          Technology &amp; construction, wholly Ghanaian-owned since{" "}
          {COMPANY.founded}.
        </p>
      </div>

      <div className="site-footer__main">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="site-footer__title">{col.title}</h2>
            <ul className="site-footer__list">
              {col.links.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="site-footer__title">Get in touch</h2>
          <address className="site-footer__address">
            {COMPANY.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <div className="site-footer__contact">
            {COMPANY.phones.map((num) => (
              <a href={`tel:${num.replace(/\s/g, "")}`} key={num}>
                {num}
              </a>
            ))}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <span>
              Mon-Fri {COMPANY.hoursWeekday} · Sat-Sun {COMPANY.hoursWeekend}
            </span>
          </div>
          <div className="site-footer__follow">
            {SOCIAL.map(({ label, Icon }) => (
              <a href="#" key={label} aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <span>
            © {COMPANY.founded}-2026 {COMPANY.legalName}. All rights reserved.
          </span>
          <div className="site-footer__bottom-links">
            <a href="#">Privacy</a>
            <span className="site-footer__region">
              <IconGlobe />
              Ghana / English
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
