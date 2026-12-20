"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

const segmentMeta: Record<string, { label: string; href?: string }> = {
  about: { label: "About", href: "/about" },
  research: { label: "Research", href: "/research" },
  education: { label: "Education & Activities", href: "/education" },
  activities: { label: "Education & Activities", href: "/education" },
  conferences: { label: "Conferences", href: "/conferences" },
  registration: { label: "Registration", href: "/registration" },
  "earthquake-safety": { label: "Earthquake Safety", href: "/earthquake-safety" },
  contact: { label: "Contact", href: "/contact" },
  privacy: { label: "Privacy", href: "/privacy" },
};

function formatSegment(segment: string): string {
  return decodeURIComponent(segment)
    .split("-")
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : ""))
    .join(" ");
}

export function RouteBreadcrumb({ currentLabel }: { currentLabel?: string }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (!segments.length) return null;

  const items = segments.map((segment, index) => {
    const isLast = index === segments.length - 1;
    const known = segmentMeta[segment];
    const builtHref = `/${segments.slice(0, index + 1).join("/")}`;

    const label =
      isLast && currentLabel && segments.length > 1
        ? currentLabel
        : known?.label ?? formatSegment(segment);

    const href = known?.href ?? builtHref;

    return { label, href, isLast };
  });

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((item) => (
        <Fragment key={`${item.href}-${item.label}`}>
          <span aria-hidden="true">/</span>
          {item.isLast ? (
            <span className="breadcrumb-current" aria-current="page">
              {item.label}
            </span>
          ) : (
            <Link href={item.href}>{item.label}</Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
