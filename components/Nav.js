"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Brand from "@/components/Brand";
import { NAV_PRIMARY, NAV_SECONDARY } from "@/components/content";
import { IconClose, IconMenu, IconSearch, IconUser } from "@/components/icons";

export default function Nav() {
  const [openIndex, setOpenIndex] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimer = useRef(null);
  const pathname = usePathname();

  /* Keep the panel open while the pointer travels from the link into it. */
  function openMenu(index) {
    clearTimeout(closeTimer.current);
    setOpenIndex(index);
  }
  function scheduleClose() {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenIndex(null), 120);
  }

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    function onKey(e) {
      if (e.key !== "Escape") return;
      setOpenIndex(null);
      setDrawerOpen(false);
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

  /* Close both menus whenever navigation actually happens. */
  useEffect(() => {
    setOpenIndex(null);
    setDrawerOpen(false);
  }, [pathname]);

  const isCurrent = (href) => pathname === href;
  const open = openIndex === null ? null : NAV_PRIMARY[openIndex];
  const allLinks = [
    ...NAV_PRIMARY.map((n) => ({ label: n.label, href: n.href })),
    ...NAV_SECONDARY,
  ];

  return (
    <header className="site-header" onMouseLeave={scheduleClose}>
      <div className="site-header__inner">
        <Brand size="header" />

        <nav className="site-nav" aria-label="Main">
          <ul className="site-nav__group">
            {NAV_PRIMARY.map((entry, i) => (
              <li
                key={entry.label}
                className={`site-nav__item${
                  openIndex === i ? " site-nav__item--open" : ""
                }`}
                onMouseEnter={() => openMenu(i)}
              >
                <Link
                  href={entry.href}
                  className={`site-nav__link${
                    isCurrent(entry.href) ? " site-nav__link--current" : ""
                  }`}
                  aria-current={isCurrent(entry.href) ? "page" : undefined}
                  aria-expanded={openIndex === i}
                  onFocus={() => openMenu(i)}
                >
                  {entry.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="site-nav__group">
            {NAV_SECONDARY.map(({ label, href }) => (
              <li key={label} onMouseEnter={scheduleClose}>
                <Link
                  href={href}
                  className={`site-nav__link${
                    isCurrent(href) ? " site-nav__link--current" : ""
                  }`}
                  aria-current={isCurrent(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="icon-btn" aria-label="Search">
            <IconSearch />
          </button>
          <Link href="/contact" className="icon-btn" aria-label="Client area">
            <IconUser />
          </Link>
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
      </div>

      {open && (
        <div className="mega" onMouseEnter={() => openMenu(openIndex)}>
          <div className="mega__inner">
            {open.links.map(({ label, href }) => (
              <Link href={href} className="mega__link" key={label}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {drawerOpen && (
        <div className="mobile-drawer">
          {allLinks.map(({ label, href }) => (
            <Link href={href} key={label}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
