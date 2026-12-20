import Image from "next/image";
import { Container, Eyebrow } from "@/components/ui";
import { HeroDepth3D } from "@/components/scroll-3d";
import { CloudLayer } from "@/components/cloud-layer";
import { RouteBreadcrumb } from "@/components/route-breadcrumb";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  crumb?: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-image">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" />
      </div>
      <CloudLayer className="page-hero-clouds" />
      <div className="contour-lines" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <HeroDepth3D className="page-hero-content">
        <Container>
          {crumb !== undefined && <RouteBreadcrumb currentLabel={title} />}
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </Container>
      </HeroDepth3D>
    </section>
  );
}
