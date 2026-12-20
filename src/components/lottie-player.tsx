"use client";

import { useEffect, useState } from "react";
import type { LottieLight as LottieLightType } from "lottie-react";
import { useReducedMotion } from "framer-motion";
import planetaryOrbit from "@/data/lottie/planetary-orbit.json";
import seismicWave from "@/data/lottie/seismic-wave.json";
import tectonicStrata from "@/data/lottie/tectonic-strata.json";
import scrollBeacon from "@/data/lottie/scroll-beacon.json";
import { cn } from "@/lib/utils";

const animations = {
  "planetary-orbit": planetaryOrbit,
  "seismic-wave": seismicWave,
  "tectonic-strata": tectonicStrata,
  "scroll-beacon": scrollBeacon,
} as const;

export type LottieSceneName = keyof typeof animations;

export function LottieScene({
  name,
  className,
  loop = true,
  ariaLabel,
}: {
  name: LottieSceneName;
  className?: string;
  loop?: boolean;
  ariaLabel?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [LottieComp, setLottieComp] = useState<typeof LottieLightType | null>(null);

  useEffect(() => {
    let active = true;
    import("lottie-react").then((mod) => {
      if (active) {
        setLottieComp(() => mod.LottieLight);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={cn("lottie-scene", className)}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {LottieComp && (
        <LottieComp
          src={animations[name]}
          loop={reduceMotion ? false : loop}
          autoplay={!reduceMotion}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
