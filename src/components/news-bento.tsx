"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { featuredCourse, newsItems, siteImages } from "@/data/site";
import { Eyebrow } from "@/components/ui/site-primitives";
import { RevealText } from "@/components/reveal-text";

type NewsCardItem = {
  category: string;
  title: string;
  date: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

const enrichedNews: NewsCardItem[] = [
  {
    ...newsItems[0],
    image: featuredCourse.image,
    imageAlt: "Sedimentology and Stratigraphy course announcement visual",
    featured: true,
  },
  {
    ...newsItems[1],
    image: siteImages.conferences,
    imageAlt: "Rock strata illustrating international earth-science conference themes",
  },
  {
    ...newsItems[2],
    image: siteImages.safety,
    imageAlt: "Geological rift illustrating earthquake safety education",
  },
];

const categories = ["All", ...Array.from(new Set(enrichedNews.map((item) => item.category)))];

export function NewsBento() {
  const [activeCat, setActiveCat] = useState("All");
  const visible =
    activeCat === "All"
      ? enrichedNews
      : enrichedNews.filter((item) => item.category === activeCat);

  return (
    <section className="section news-bento-section">
      <div className="container">
        <div className="news-bento-header">
          <div>
            <Eyebrow>From the Institute</Eyebrow>
            <RevealText
              text="Latest announcements, symposia & public guides."
              as="h2"
              className="news-bento-title"
            />
          </div>
          <div className="news-filter-chips" role="group" aria-label="Filter updates">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="filter-button"
                aria-pressed={activeCat === cat}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="news-bento-grid">
          {visible.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={`news-bento-card ${
                activeCat === "All" && idx === 0 ? "news-bento-featured" : ""
              }`}
              data-cursor="View"
            >
              <div className="news-bento-media">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className="news-bento-body">
                <div className="news-bento-meta">
                  <span className="news-bento-cat">{item.category}</span>
                  <span className="news-bento-date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="news-bento-action">
                  <span>Read more</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
