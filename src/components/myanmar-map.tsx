"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  MapPin,
  Minus,
  Plus,
  Radio,
  RotateCcw,
} from "lucide-react";
import type {
  GeoJSONSource,
  LngLatBoundsLike,
  Map as MapLibreMap,
  Marker as MapLibreMarker,
  StyleSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Eyebrow } from "@/components/ui/site-primitives";
import { RevealText } from "@/components/reveal-text";
import { GlassCard } from "@/components/glass-card";

type FieldSite = {
  id: string;
  name: string;
  region: string;
  category: string;
  coordinates: string;
  lngLat: [number, number];
  zoom: number;
  summary: string;
  focus: string;
  href: string;
};

const MYANMAR_BOUNDS: LngLatBoundsLike = [
  [92.0, 9.7],
  [101.3, 28.5],
];

const MYANMAR_CENTER: [number, number] = [96.2, 19.3];

const OPENFREEMAP_FIORD_STYLE = "https://tiles.openfreemap.org/styles/fiord";

const fieldSites: FieldSite[] = [
  {
    id: "mandalay-sagaing",
    name: "Mandalay & Sagaing Fault Corridor",
    region: "Central Myanmar",
    category: "Active Tectonics & Seismic Hazard",
    coordinates: "21.96° N, 96.09° E",
    lngLat: [96.0891, 21.9588],
    zoom: 6.8,
    summary:
      "Core study zone for active strike-slip fault mechanics, surface rupture field mapping, and urban seismic hazard assessment.",
    focus: "PSHA · Surface Ruptures · Urban Microzonation",
    href: "/conferences/first-anniversary-mandalay-earthquake-2026",
  },
  {
    id: "shan-karst",
    name: "Shan Plateau Karst Belt",
    region: "Shan State",
    category: "Speleology & Geomorphology",
    coordinates: "20.79° N, 97.04° E",
    lngLat: [97.0378, 20.7892],
    zoom: 6.8,
    summary:
      "Extensive carbonate highland landscapes offering vital windows into speleology, karst hydrogeology, and Quaternary tectonic uplift.",
    focus: "Speleology · Carbonate Stratigraphy · Hydrogeology",
    href: "/research/speleology",
  },
  {
    id: "chindwin-basin",
    name: "Chindwin & Central Sedimentary Basin",
    region: "Northwest Myanmar",
    category: "Sedimentology & Stratigraphy",
    coordinates: "23.15° N, 94.92° E",
    lngLat: [94.92, 23.15],
    zoom: 6.6,
    summary:
      "Thick Cenozoic sedimentary sequences key to teaching depositional environments, stratigraphic correlation, and basin analysis.",
    focus: "Stratigraphy · Basin Analysis · Paleontology",
    href: "/registration",
  },
  {
    id: "yangon-microzonation",
    name: "Yangon Metropolitan Microzonation",
    region: "Lower Myanmar",
    category: "Urban Seismic Risk Mitigation",
    coordinates: "16.87° N, 96.20° E",
    lngLat: [96.1951, 16.8661],
    zoom: 7.2,
    summary:
      "Subsurface S-wave velocity profiling, site amplification studies, and preparedness guidance supporting safer urban infrastructure.",
    focus: "Microtremor Analysis · Site Characterization · Safety",
    href: "/earthquake-safety",
  },
  {
    id: "rakhine-subduction",
    name: "Indo-Burman & Rakhine Margin",
    region: "Western Margin",
    category: "Subduction & Geodynamics",
    coordinates: "19.43° N, 93.55° E",
    lngLat: [93.5515, 19.4316],
    zoom: 6.7,
    summary:
      "Convergent plate-boundary zone illuminating Indian continental subduction, coastal uplift, and regional tsunami geology.",
    focus: "Plate Tectonics · Marine Geophysics · Geohazards",
    href: "/research/resources-environment",
  },
];

// Geographic trace of the Sagaing Fault corridor (Indawgyi -> Sagaing -> Naypyidaw -> Bago -> Andaman Sea)
const SAGAING_FAULT_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Sagaing Fault" },
      geometry: {
        type: "LineString",
        coordinates: [
          [96.45, 25.95],
          [96.32, 25.15],
          [96.16, 24.35],
          [96.02, 23.5],
          [95.98, 22.88],
          [95.98, 21.88],
          [96.05, 20.85],
          [96.14, 20.42],
          [96.22, 19.74],
          [96.43, 18.94],
          [96.44, 18.48],
          [96.46, 17.34],
          [96.52, 16.55],
          [96.4, 15.8],
          [96.15, 14.9],
        ],
      },
    },
  ],
};

// Geographic trace of the Ayeyarwady River mainstem (Myitkyina -> Mandalay -> Bagan -> Delta)
const AYEYARWADY_RIVER_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Ayeyarwady River" },
      geometry: {
        type: "LineString",
        coordinates: [
          [97.4, 25.39],
          [97.23, 24.25],
          [96.65, 24.22],
          [96.33, 24.18],
          [96.01, 23.5],
          [96.04, 22.65],
          [96.07, 21.97],
          [95.94, 21.85],
          [95.36, 21.46],
          [95.09, 21.33],
          [94.86, 21.17],
          [94.92, 20.15],
          [95.22, 18.82],
          [95.46, 17.65],
          [95.25, 16.5],
          [95.08, 15.8],
        ],
      },
    },
  ],
};

function readToken(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return value || fallback;
}

function buildFallbackDarkStyle(bgColor: string): StyleSpecification {
  return {
    version: 8,
    sources: {
      "carto-dark": {
        type: "raster",
        tiles: [
          "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
          "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
          "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        ],
        tileSize: 256,
        attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
      },
    },
    layers: [
      {
        id: "bg",
        type: "background",
        paint: { "background-color": bgColor },
      },
      {
        id: "carto-dark-layer",
        type: "raster",
        source: "carto-dark",
        minzoom: 0,
        maxzoom: 19,
      },
    ],
  };
}

function findStyleTextFont(map: MapLibreMap): string[] | null {
  const style = map.getStyle();
  if (!style?.glyphs || !Array.isArray(style.layers)) return null;
  for (const layer of style.layers) {
    if (layer.type === "symbol" && layer.layout && "text-font" in layer.layout) {
      const font = layer.layout["text-font"];
      if (Array.isArray(font) && font.length > 0 && typeof font[0] === "string") {
        return font as string[];
      }
    }
  }
  return null;
}

function addGeologyOverlays(map: MapLibreMap) {
  const gold = readToken("--gold", "rgb(214, 179, 110)");
  const tide = readToken("--tide", "rgb(77, 196, 184)");
  const ink = readToken("--ink", "rgb(7, 17, 31)");

  if (!map.getSource("ayeyarwady-river")) {
    map.addSource("ayeyarwady-river", {
      type: "geojson",
      data: AYEYARWADY_RIVER_GEOJSON,
    });
  } else {
    (map.getSource("ayeyarwady-river") as GeoJSONSource).setData(
      AYEYARWADY_RIVER_GEOJSON
    );
  }

  if (!map.getLayer("ayeyarwady-river-glow")) {
    map.addLayer({
      id: "ayeyarwady-river-glow",
      type: "line",
      source: "ayeyarwady-river",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": tide,
        "line-width": ["interpolate", ["linear"], ["zoom"], 4, 5, 8, 9],
        "line-opacity": 0.22,
        "line-blur": 4,
      },
    });
  }

  if (!map.getLayer("ayeyarwady-river-line")) {
    map.addLayer({
      id: "ayeyarwady-river-line",
      type: "line",
      source: "ayeyarwady-river",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": tide,
        "line-width": ["interpolate", ["linear"], ["zoom"], 4, 1.8, 8, 3],
        "line-opacity": 0.85,
      },
    });
  }

  if (!map.getSource("sagaing-fault")) {
    map.addSource("sagaing-fault", {
      type: "geojson",
      data: SAGAING_FAULT_GEOJSON,
    });
  } else {
    (map.getSource("sagaing-fault") as GeoJSONSource).setData(
      SAGAING_FAULT_GEOJSON
    );
  }

  if (!map.getLayer("sagaing-fault-glow")) {
    map.addLayer({
      id: "sagaing-fault-glow",
      type: "line",
      source: "sagaing-fault",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": gold,
        "line-width": ["interpolate", ["linear"], ["zoom"], 4, 6, 8, 10],
        "line-opacity": 0.2,
        "line-blur": 4,
      },
    });
  }

  if (!map.getLayer("sagaing-fault-line")) {
    map.addLayer({
      id: "sagaing-fault-line",
      type: "line",
      source: "sagaing-fault",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": gold,
        "line-width": ["interpolate", ["linear"], ["zoom"], 4, 2.2, 8, 3.2],
        "line-dasharray": [3.2, 2.2],
        "line-opacity": 0.95,
      },
    });
  }

  const textFont = findStyleTextFont(map);
  if (textFont && !map.getLayer("sagaing-fault-label")) {
    map.addLayer({
      id: "sagaing-fault-label",
      type: "symbol",
      source: "sagaing-fault",
      layout: {
        "symbol-placement": "line",
        "text-field": "SAGAING FAULT",
        "text-font": textFont,
        "text-size": 10.5,
        "text-letter-spacing": 0.22,
        "text-offset": [0, -1],
        "symbol-spacing": 280,
      },
      paint: {
        "text-color": gold,
        "text-halo-color": ink,
        "text-halo-width": 1.6,
      },
    });
  }
}

export function MyanmarMap() {
  const [activeId, setActiveId] = useState<string>(fieldSites[0].id);
  const [isVisible, setIsVisible] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [isOverview, setIsOverview] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const mapCardRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<
    Map<string, { marker: MapLibreMarker; button: HTMLButtonElement }>
  >(new Map());
  const usedFallbackRef = useRef(false);

  const activeSite =
    fieldSites.find((site) => site.id === activeId) ?? fieldSites[0];

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Lazy-mount MapLibre when user approaches the map section
  useEffect(() => {
    if (isVisible) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  const focusSite = useCallback(
    (site: FieldSite) => {
      setActiveId(site.id);
      setIsOverview(false);
      const map = mapRef.current;
      if (!map) return;

      if (prefersReducedMotion()) {
        map.jumpTo({ center: site.lngLat, zoom: site.zoom });
      } else {
        map.flyTo({
          center: site.lngLat,
          zoom: site.zoom,
          speed: 1.15,
          curve: 1.25,
          essential: true,
        });
      }
    },
    [prefersReducedMotion]
  );

  const resetOverview = useCallback(() => {
    setIsOverview(true);
    const map = mapRef.current;
    if (!map) return;
    map.fitBounds(MYANMAR_BOUNDS, {
      padding: { top: 38, bottom: 56, left: 32, right: 32 },
      duration: prefersReducedMotion() ? 0 : 900,
    });
  }, [prefersReducedMotion]);

  const handleZoom = useCallback(
    (delta: number) => {
      const map = mapRef.current;
      if (!map) return;
      const targetZoom = Math.min(11, Math.max(4, map.getZoom() + delta));
      if (prefersReducedMotion()) {
        map.setZoom(targetZoom);
      } else {
        map.easeTo({ zoom: targetZoom, duration: 320 });
      }
    },
    [prefersReducedMotion]
  );

  // Initialize MapLibre GL JS client-side
  useEffect(() => {
    if (!isVisible || !mapContainerRef.current || mapRef.current) return;

    let cancelled = false;
    let fittedOnce = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    const container = mapContainerRef.current;

    void (async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        if (cancelled || !container) return;

        // Point MapLibre v6 workers to our static public worker so bundled chunks never 404
        maplibregl.setWorkerUrl("/maplibre-gl-worker.js");

        const map = new maplibregl.Map({
          container,
          style: OPENFREEMAP_FIORD_STYLE,
          center: MYANMAR_CENTER,
          zoom: 4.8,
          minZoom: 4,
          maxZoom: 11.5,
          scrollZoom: false,
          dragRotate: false,
          pitchWithRotate: false,
          attributionControl: { compact: true },
        });

        mapRef.current = map;

        const switchToFallbackStyle = () => {
          if (cancelled || usedFallbackRef.current) return;
          usedFallbackRef.current = true;
          const ink = readToken("--ink", "rgb(7, 17, 31)");
          map.setStyle(buildFallbackDarkStyle(ink));
        };

        // If OpenFreeMap style doesn't respond within 4.5s, switch to CARTO Dark Matter tiles
        fallbackTimer = setTimeout(() => {
          if (!cancelled && !map.isStyleLoaded()) {
            switchToFallbackStyle();
          }
        }, 4500);

        map.on("style.load", () => {
          if (cancelled) return;
          if (fallbackTimer) {
            clearTimeout(fallbackTimer);
            fallbackTimer = null;
          }
          addGeologyOverlays(map);
          if (!fittedOnce) {
            fittedOnce = true;
            map.fitBounds(MYANMAR_BOUNDS, {
              padding: { top: 38, bottom: 56, left: 32, right: 32 },
              duration: 0,
            });
          }
          setMapReady(true);
        });

        map.on("load", () => {
          if (cancelled) return;
          setMapReady(true);
        });

        map.on("error", () => {
          if (cancelled) return;
          if (!map.isStyleLoaded()) {
            switchToFallbackStyle();
          }
        });

        // Add interactive custom HTML markers at exact geographic coordinates
        const createdMarkers = new Map<
          string,
          { marker: MapLibreMarker; button: HTMLButtonElement }
        >();

        for (const site of fieldSites) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = `map-pin maplibre-site-pin${
            site.id === fieldSites[0].id ? " is-selected" : ""
          }`;
          button.setAttribute("aria-label", `${site.name} (${site.region})`);
          button.setAttribute(
            "aria-pressed",
            site.id === fieldSites[0].id ? "true" : "false"
          );
          button.dataset.cursor = "View";

          const pulse = document.createElement("span");
          pulse.className = "map-pin-pulse";
          pulse.setAttribute("aria-hidden", "true");

          const core = document.createElement("span");
          core.className = "map-pin-core";
          core.setAttribute("aria-hidden", "true");

          const tooltip = document.createElement("span");
          tooltip.className = "map-pin-tooltip";
          tooltip.textContent = site.name;

          button.append(pulse, core, tooltip);
          button.addEventListener("click", (event) => {
            event.stopPropagation();
            focusSite(site);
          });

          const marker = new maplibregl.Marker({
            element: button,
            anchor: "center",
          })
            .setLngLat(site.lngLat)
            .addTo(map);

          createdMarkers.set(site.id, { marker, button });
        }

        markersRef.current = createdMarkers;
      } catch {
        if (!cancelled) {
          setMapReady(true);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
      }
      markersRef.current.forEach(({ marker }) => marker.remove());
      markersRef.current.clear();
      mapRef.current?.remove();
      mapRef.current = null;
      usedFallbackRef.current = false;
      setMapReady(false);
    };
  }, [isVisible, focusSite]);

  // Sync active marker selection state
  useEffect(() => {
    markersRef.current.forEach(({ button }, id) => {
      const selected = id === activeId;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }, [activeId]);

  // Capture trackpad pinch-to-zoom (Ctrl+wheel / Safari gestures) on the map card
  // so pinching zooms the map instead of zooming the entire browser page,
  // while plain two-finger scrolling continues scrolling the webpage smoothly.
  useEffect(() => {
    const card = mapCardRef.current;
    if (!card) return;

    let gestureBaseZoom: number | null = null;

    type SafariGestureEvent = Event & {
      scale?: number;
      clientX?: number;
      clientY?: number;
    };

    const getAroundPoint = (clientX?: number, clientY?: number) => {
      const map = mapRef.current;
      const canvasEl = mapContainerRef.current;
      if (!map || !canvasEl || clientX == null || clientY == null) return undefined;
      const rect = canvasEl.getBoundingClientRect();
      return map.unproject([clientX - rect.left, clientY - rect.top]);
    };

    const handleWheel = (event: WheelEvent) => {
      // Trackpad pinch gestures & Ctrl+scroll set ctrlKey === true
      if (!event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();

      const map = mapRef.current;
      if (!map) return;

      const delta = Math.max(-0.55, Math.min(0.55, -event.deltaY * 0.012));
      const nextZoom = Math.min(11.5, Math.max(4, map.getZoom() + delta));
      const around = getAroundPoint(event.clientX, event.clientY);
      map.zoomTo(nextZoom, { around, duration: 0 });
    };

    const handleGestureStart = (event: Event) => {
      event.preventDefault();
      const map = mapRef.current;
      gestureBaseZoom = map ? map.getZoom() : null;
    };

    const handleGestureChange = (event: Event) => {
      event.preventDefault();
      const map = mapRef.current;
      const gesture = event as SafariGestureEvent;
      if (!map || gestureBaseZoom == null || !gesture.scale || gesture.scale <= 0) return;

      const nextZoom = Math.min(
        11.5,
        Math.max(4, gestureBaseZoom + Math.log2(gesture.scale))
      );
      const around = getAroundPoint(gesture.clientX, gesture.clientY);
      map.zoomTo(nextZoom, { around, duration: 0 });
    };

    const handleGestureEnd = (event: Event) => {
      event.preventDefault();
      gestureBaseZoom = null;
    };

    card.addEventListener("wheel", handleWheel, { passive: false });
    card.addEventListener("gesturestart", handleGestureStart, { passive: false });
    card.addEventListener("gesturechange", handleGestureChange, { passive: false });
    card.addEventListener("gestureend", handleGestureEnd, { passive: false });

    return () => {
      card.removeEventListener("wheel", handleWheel);
      card.removeEventListener("gesturestart", handleGestureStart);
      card.removeEventListener("gesturechange", handleGestureChange);
      card.removeEventListener("gestureend", handleGestureEnd);
    };
  }, []);

  return (
    <section
      id="myanmar-map"
      ref={sectionRef}
      className="section myanmar-map-section"
      aria-labelledby="map-heading"
    >
      <div className="container">
        <div className="map-header">
          <div>
            <Eyebrow>Interactive Field Geography</Eyebrow>
            <RevealText
              text="Geoscience across Myanmar’s living terrain."
              as="h2"
              className="map-title"
            />
          </div>
          <p className="map-lead">
            Explore key geological regions, the Sagaing Fault corridor, and
            research themes studied across MIEPS programs and collaborations.
          </p>
        </div>

        <div className="map-stage">
          <div ref={mapCardRef} className="map-visual-card map-visual-card-live">
            <div
              ref={mapContainerRef}
              className="maplibre-canvas"
              role="region"
              aria-label="Interactive MapLibre map of Myanmar highlighting geological study zones, the Sagaing Fault, and the Ayeyarwady River"
            />

            {!mapReady && (
              <div className="map-loading-overlay" aria-live="polite">
                <Compass size={20} className="map-loading-icon" aria-hidden="true" />
                <span>Loading Myanmar geoscience map…</span>
              </div>
            )}

            {/* Top-left active coordinates pill */}
            <div className="map-status-pill" aria-hidden="true">
              <span className="map-status-dot" />
              <span>
                {isOverview
                  ? "Myanmar Overview · Drag to pan · Pinch to zoom"
                  : `${activeSite.region} · ${activeSite.coordinates}`}
              </span>
            </div>

            {/* Top-right custom zoom & reset controls */}
            <div className="map-controls" role="group" aria-label="Map navigation controls">
              <button
                type="button"
                className="map-control-btn"
                onClick={() => handleZoom(1)}
                aria-label="Zoom in"
                title="Zoom in"
              >
                <Plus size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="map-control-btn"
                onClick={() => handleZoom(-1)}
                aria-label="Zoom out"
                title="Zoom out"
              >
                <Minus size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="map-control-btn"
                onClick={resetOverview}
                aria-label="Reset view to full Myanmar map"
                title="Reset Myanmar view"
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="map-legend" aria-hidden="true">
              <span>
                <i className="legend-fault" /> Sagaing Fault
              </span>
              <span>
                <i className="legend-river" /> Ayeyarwady Corridor
              </span>
              <span>
                <i className="legend-site" /> Study Region
              </span>
            </div>
          </div>

          {/* Interactive Detail Panel + Site Selector */}
          <div className="map-sidebar">
            <GlassCard tone="dark" className="map-detail-card">
              <div className="map-detail-meta">
                <span className="map-detail-badge">
                  <Radio size={13} aria-hidden="true" />
                  <span>{activeSite.category}</span>
                </span>
                <span className="map-detail-coords">{activeSite.coordinates}</span>
              </div>
              <h3>{activeSite.name}</h3>
              <p className="map-detail-region">
                <MapPin size={14} aria-hidden="true" />
                <span>{activeSite.region}</span>
              </p>
              <p className="map-detail-summary">{activeSite.summary}</p>
              <div className="map-detail-focus">{activeSite.focus}</div>
              <Link
                href={activeSite.href}
                className="map-detail-link"
                data-cursor="Explore"
              >
                <span>Explore related work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </GlassCard>

            <div
              className="map-site-list"
              role="tablist"
              aria-label="Myanmar field study zones"
            >
              {fieldSites.map((site) => {
                const isSelected = site.id === activeSite.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`map-site-item ${isSelected ? "is-selected" : ""}`}
                    onClick={() => focusSite(site)}
                  >
                    <strong>{site.name}</strong>
                    <span>
                      {site.region} · {site.coordinates}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
