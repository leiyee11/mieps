import { socialLinks, type SocialPlatform } from "@/data/site";
import { cn } from "@/lib/utils";

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V21h3.35Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 1.96 12a28.8 28.8 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22.04 12a28.8 28.8 0 0 0-.46-4.81ZM10 15.12V8.88L15.27 12 10 15.12Z" />
        </svg>
      );
  }
}

export function SocialLinks({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn("social-links", variant === "light" && "social-links-light", className)}
      aria-label="MIEPS social media"
    >
      {socialLinks.map((item) => (
        <a
          key={item.platform}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="social-link"
          aria-label={item.label}
          title={item.label}
        >
          <SocialIcon platform={item.platform} />
        </a>
      ))}
    </div>
  );
}
