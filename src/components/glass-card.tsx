import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "glass-card",
        tone === "light" ? "glass-card-light" : "glass-card-dark",
        className,
      )}
    >
      {children}
    </div>
  );
}
