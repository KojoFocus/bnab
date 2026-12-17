"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "@/components/Brand";
import { NAV_COMPANY, NAV_SERVICES } from "@/components/content";
import { IconClose, IconMenu } from "@/components/icons";

export default function Nav() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  /* Close the drawer whenever navigation actually happens. */
  useEffect(() => setDrawerOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Brand size="header" />

        <nav className="site-nav" aria-label="Main">
          {[NAV_SERVICES, NAV_COMPANY].map((group) => (
            <ul className="site-nav__group" key={group[0].href}>
              {group.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`site-nav__link${
                      pathname === href ? " site-nav__link--current" : ""
                    }`}
                    aria-current={pathname === href ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <button
          type="button"
          className="icon-btn site-header__burger"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          {drawerOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {drawerOpen && (
        <nav className="mobile-drawer" aria-label="Main">
          {[...NAV_SERVICES, ...NAV_COMPANY].map(({ label, href }) => (
            <Link href={href} key={href} onClick={() => setDrawerOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
