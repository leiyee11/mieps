"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { contactEmails } from "@/data/site";
import { SocialLinks } from "@/components/social-links";

export function ContactChannels() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(email);
      setTimeout(() => setCopied((curr) => (curr === email ? null : curr)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <aside className="contact-desk-card" aria-label="Direct contact channels">
      <div className="contour-lines contact-desk-contours" aria-hidden="true" />
      <div className="contact-desk-inner">
        <div className="contact-desk-head">
          <span className="contact-desk-eyebrow">Direct Channels</span>
          <h2>Reach the right MIEPS office directly.</h2>
          <p>
            Select an office below to email directly or copy the address with
            one click.
          </p>
        </div>

        <div className="contact-desk-list">
          {contactEmails.map((item) => {
            const isCopied = copied === item.email;
            return (
              <div className="contact-channel-row" key={item.email}>
                <a
                  href={`mailto:${item.email}`}
                  className="contact-channel-main"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <div className="contact-channel-text">
                    <span className="contact-channel-label">{item.label}</span>
                    <strong>{item.email}</strong>
                    <span className="contact-channel-note">{item.note}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${isCopied ? "is-copied" : ""}`}
                  onClick={() => copyEmail(item.email)}
                  aria-label={`Copy ${item.email}`}
                  title={isCopied ? "Copied" : "Copy email"}
                >
                  {isCopied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="contact-desk-footer">
          <div className="contact-location-line">
            <MapPin size={14} aria-hidden="true" />
            <span>Myanmar Institute of Earth &amp; Planetary Sciences · 21°N 96°E</span>
          </div>
          <SocialLinks variant="dark" />
        </div>
      </div>
    </aside>
  );
}
