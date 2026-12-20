"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { contactEmails, navItems, researchAreas } from "@/data/site";
import { Container } from "@/components/ui";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice("Enter a valid email address.");
      return;
    }
    setNotice("Preview only — newsletter signup is not connected to a mailing service yet.");
    setEmail("");
  }

  return (
    <footer className="site-footer">
      <div className="contour-lines footer-contours" aria-hidden="true" />
      <div className="footer-watermark" aria-hidden="true">
        MIEPS
      </div>

      <Container className="footer-inner">
        <div className="footer-main">
          <div className="footer-about">
            <Link className="brand brand-footer" href="/" aria-label="MIEPS home">
              <Image
                className="brand-logo"
                src="/images/logo.png"
                alt="Myanmar Institute of Earth and Planetary Sciences"
                width={696}
                height={442}
              />
            </Link>
            <p>
              Advancing earth and planetary sciences through research, education,
              collaboration, and community engagement across Myanmar and beyond.
            </p>
            <SocialLinks variant="dark" className="my-4" />
            <span className="footer-note">
              Institutional information and advisor profiles are adapted from
              published MIEPS materials. Placeholder terrain photography is
              marked for replacement with institute field imagery.
            </span>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <h2>Research areas</h2>
            {researchAreas.map((area) => (
              <Link href={`/research/${area.slug}`} key={area.slug}>
                {area.title}
              </Link>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h2>Contact &amp; updates</h2>
            <div className="footer-emails">
              {contactEmails.map((item) => (
                <a
                  key={item.email}
                  href={`mailto:${item.email}`}
                  className="footer-email-link"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>{item.email}</span>
                </a>
              ))}
            </div>
            <form className="footer-newsletter" onSubmit={handleSubscribe} noValidate>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="you@institution.org"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setNotice("");
                }}
              />
              <button type="submit" aria-label="Subscribe preview">
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </form>
            {notice && <p className="footer-newsletter-note" role="status">{notice}</p>}
            <Link className="footer-contact-link" href="/contact">
              Contact MIEPS <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NorthStar IT Solution</span>
          <span>
            <Link href="/privacy">Privacy</Link> · Science for a deeper
            understanding of our planet.
          </span>
        </div>
      </Container>
    </footer>
  );
}
