"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/site";
import { useLanguage } from "@/components/language-provider";

const primaryPillLinks = [
  { href: "/", key: "/" },
  { href: "/about", key: "/about" },
  { href: "/research", key: "/research" },
  { href: "/education", key: "/education" },
  { href: "/conferences", key: "/conferences" },
  { href: "/earthquake-safety", key: "/earthquake-safety" },
  { href: "/contact", key: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { locale, setLocale, t } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  const solid = scrolled || pathname !== "/";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      if (y > 180 && y - lastY.current > 8 && !menuOpen) {
        setHidden(true);
      } else if (lastY.current - y > 6 || y < 120) {
        setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`site-header ${solid ? "site-header-solid" : ""} ${
        hidden && !menuOpen ? "site-header-hidden" : ""
      }`}
    >
      <nav className="nav-shell container" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="MIEPS home">
          <Image
            className="brand-logo"
            src={solid ? "/images/logo-dark.png" : "/images/logo.png"}
            alt="Myanmar Institute of Earth and Planetary Sciences"
            width={696}
            height={442}
            priority
          />
        </Link>

        {/* Centered Pill Navigation with Sliding Active Pill */}
        <div className="desktop-nav-pill" role="menubar">
          {primaryPillLinks.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`pill-nav-link ${active ? "pill-nav-link-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="pill-nav-indicator"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    aria-hidden="true"
                  />
                )}
                <span className="pill-nav-label">{t.nav[item.key] ?? item.key}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Side: Language Toggle */}
        <div className="nav-right-actions">
          <div
            className={`lang-switch ${solid ? "lang-switch-light" : ""}`}
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              className={`lang-btn ${locale === "en" ? "is-active" : ""}`}
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${locale === "mm" ? "is-active" : ""}`}
              onClick={() => setLocale("mm")}
              aria-pressed={locale === "mm"}
            >
              MM
            </button>
          </div>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <div className="mobile-menu-inner container">
              <div className="mobile-lang-row">
                <span>Language</span>
                <div className="lang-switch lang-switch-light">
                  <button
                    type="button"
                    className={`lang-btn ${locale === "en" ? "is-active" : ""}`}
                    onClick={() => setLocale("en")}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`lang-btn ${locale === "mm" ? "is-active" : ""}`}
                    onClick={() => setLocale("mm")}
                  >
                    မြန်မာ
                  </button>
                </div>
              </div>
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.03 }}
                >
                  <Link
                    href={item.href}
                    className="mobile-nav-link"
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{t.nav[item.href] ?? item.label}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
