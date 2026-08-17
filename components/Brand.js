import Link from "next/link";
import { COMPANY } from "@/components/content";

/* One logo, two placements. `size` picks the CSS custom property that scales
   it — the header and footer marks are sized independently so the footer can
   carry more weight without pushing the header taller. */
export default function Brand({ size = "header", withName = false }) {
  return (
    <Link href="/" className={`brand brand--${size}`} aria-label={`${COMPANY.legalName} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bnab_logo.png"
        alt={withName ? "" : COMPANY.legalName}
        width={428}
        height={355}
      />
      {withName && <span className="brand__name">{COMPANY.legalName}</span>}
    </Link>
  );
}
