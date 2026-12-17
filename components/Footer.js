import Link from "next/link";
import Brand from "@/components/Brand";
import { COMPANY, NAV_COMPANY, NAV_SERVICES, SOCIAL } from "@/components/content";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconX,
} from "@/components/icons";

const SOCIAL_ICONS = {
  LinkedIn: IconLinkedIn,
  Facebook: IconFacebook,
  Instagram: IconInstagram,
  X: IconX,
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Brand size="footer" withName />

        {[NAV_SERVICES, NAV_COMPANY].map((links) => (
          <ul className="site-footer__list" key={links[0].href}>
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        ))}

        <ul className="site-footer__list">
          <li>
            <a href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`}>
              {COMPANY.phones[0]}
            </a>
          </li>
          <li>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </li>
          <li>Adjiringanor, Accra</li>
        </ul>
      </div>

      <div className="site-footer__bottom">
        <span>
          © {COMPANY.founded}-2026 {COMPANY.legalName}
        </span>
        {SOCIAL.length > 0 && (
          <div className="site-footer__follow">
            {SOCIAL.map(({ label, href }) => {
              const Icon = SOCIAL_ICONS[label];
              return (
                <a href={href} key={label} aria-label={label}>
                  <Icon />
                </a>
              );
            })}
          </div>
        )}
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
