"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapboxOverlay } from "@deck.gl/mapbox";
import { PathLayer } from "@deck.gl/layers";
// Uncomment for animated TripsLayer alternative:
// import { TripsLayer } from "@deck.gl/geo-layers";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, AlertTriangle } from "lucide-react";
import { portCities } from "@/lib/ports";
import type { RouteCalculationResponse, DetectedChokepoint } from "@/lib/routing-types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface MarkerScreenPos {
  id: string;
  name: string;
  severity: DetectedChokepoint["severity"];
  x: number;
  y: number;
}

interface PathDatum {
  path: [number, number][];
}

export interface MapViewProps {
  sourceCity: string;
  destCity: string;
  className?: string;
  hideEmptyOverlay?: boolean;
  onRouteCalculated?: (data: RouteCalculationResponse | null) => void;
}

// ─── Severity → neon accent ───────────────────────────────────────────────────

const SEVERITY_COLORS: Record<DetectedChokepoint["severity"], { ring: string; dot: string; label: string }> = {
  critical: { ring: "border-red-500",    dot: "bg-red-500",    label: "text-red-400"    },
  high:     { ring: "border-orange-500", dot: "bg-orange-500", label: "text-orange-400" },
  medium:   { ring: "border-amber-500",  dot: "bg-amber-500",  label: "text-amber-400"  },
};

const SEVERITY_SHADOW: Record<DetectedChokepoint["severity"], string> = {
  critical: "0 0 14px rgba(239,68,68,0.9)",
  high:     "0 0 14px rgba(249,115,22,0.9)",
  medium:   "0 0 14px rgba(245,158,11,0.9)",
};

// ─── Deck.gl layer builder ────────────────────────────────────────────────────

function buildRouteLayers(coordinates: [number, number][]): PathLayer<PathDatum>[] {
  const data: PathDatum[] = [{ path: coordinates }];
  const common = {
    data,
    getPath: (d: PathDatum) => d.path,
    capRounded:   true,
    jointRounded: true,
    pickable:     false,
  };

  return [
    // Outer diffuse glow
    new PathLayer<PathDatum>({
      ...common,
      id: "route-glow-outer",
      getColor: [59, 130, 246, 18] as [number, number, number, number],
      getWidth: 22,
      widthUnits: "pixels",
      widthMinPixels: 22,
    }),
    // Mid glow
    new PathLayer<PathDatum>({
      ...common,
      id: "route-glow-mid",
      getColor: [99, 157, 246, 55] as [number, number, number, number],
      getWidth: 10,
      widthUnits: "pixels",
      widthMinPixels: 10,
    }),
    // Bright core
    new PathLayer<PathDatum>({
      ...common,
      id: "route-core",
      getColor: [147, 197, 253, 255] as [number, number, number, number],
      getWidth: 2.5,
      widthUnits: "pixels",
      widthMinPixels: 2.5,
    }),
  ];

  /*
   * ── TripsLayer alternative (animated glowing vessel trail) ──────────────
   *
   * Uncomment the import at the top of this file and replace the return above
   * with this block, then wire `animTime` via requestAnimationFrame.
   *
   * const timestamps = coordinates.map((_, i) => (i / (coordinates.length - 1)) * 1000);
   *
   * return [new TripsLayer({
   *   id: "route-trips",
   *   data: [{ path: coordinates, timestamps }],
   *   getPath: (d) => d.path,
   *   getTimestamps: (d) => d.timestamps,
   *   getColor: [99, 179, 237],
   *   currentTime: animTime,   // <- animTime.current, updated via rAF
   *   trailLength: 220,
   *   widthMinPixels: 3,
   *   capRounded: true,
   * })];
   */
}

// ─── Component ───────────────────────────────────────────────────────────────

export function MapView({
  sourceCity,
  destCity,
  className = "",
  hideEmptyOverlay = false,
  onRouteCalculated,
}: MapViewProps) {
  const mapContainer  = useRef<HTMLDivElement>(null);
  const mapRef        = useRef<maplibregl.Map | null>(null);
  const overlayRef    = useRef<MapboxOverlay | null>(null);

  const [mapLoaded,   setMapLoaded]   = useState(false);
  const [isLoading,   setIsLoading]   = useState(false);
  const [routeData,   setRouteData]   = useState<RouteCalculationResponse | null>(null);
  const [markerPositions, setMarkerPositions] = useState<MarkerScreenPos[]>([]);

  // ── Map initialisation ────────────────────────────────────────────────────

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const m = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        name: "Dark Maritime",
        sources: {
          "carto-dark": {
            type: "raster",
            tiles: [
              "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
              "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
              "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
            ],
            tileSize: 256,
            attribution: "© CARTO",
          },
        },
        layers: [
          { id: "carto-dark-layer", type: "raster", source: "carto-dark", minzoom: 0, maxzoom: 19 },
        ],
      },
      center: [50, 25],
      zoom: 1.5,
    });

    // Attach deck.gl overlay — renders on top of MapLibre without WebGL conflicts
    const deckOverlay = new MapboxOverlay({ interleaved: false, layers: [] });
    m.addControl(deckOverlay as unknown as maplibregl.IControl);
    overlayRef.current = deckOverlay;

    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    m.on("load", () => setMapLoaded(true));

    mapRef.current = m;
    return () => {
      m.remove();
      mapRef.current = null;
      overlayRef.current = null;
    };
  }, []);

  // ── Port markers (MapLibre native) ────────────────────────────────────────

  useEffect(() => {
    const m = mapRef.current;
    if (!m || !mapLoaded) return;

    document.querySelectorAll(".city-marker").forEach((el) => el.remove());

    const src = portCities[sourceCity];
    const dst = portCities[destCity];
    const points: [number, number][] = [];

    [
      { c: src, color: "#22c55e" },
      { c: dst, color: "#ef4444" },
    ].forEach(({ c, color }) => {
      if (!c) return;
      const el = document.createElement("div");
      el.className = "city-marker";
      el.style.cssText = `
        width:12px;height:12px;background:${color};border:2px solid rgba(255,255,255,0.9);
        border-radius:50%;box-shadow:0 0 14px ${color}99,0 0 4px ${color};
        cursor:pointer;
      `;
      new maplibregl.Marker({ element: el })
        .setLngLat([c.lng, c.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 16 }).setHTML(
            `<div style="font-family:Inter,sans-serif;padding:4px">
              <div style="font-weight:700;font-size:13px;color:#e2e8f0">${c.name}</div>
              <div style="font-size:11px;color:#a1a1aa">${c.country}</div>
            </div>`
          )
        )
        .addTo(m);
      points.push([c.lng, c.lat]);
    });

    if (points.length === 2) {
      const bounds = new maplibregl.LngLatBounds();
      bounds.extend(points[0]!);
      bounds.extend(points[1]!);
      m.fitBounds(bounds, { padding: 90, duration: 900, maxZoom: 6 });
    } else if (points.length === 1) {
      m.flyTo({ center: points[0]!, zoom: 5, duration: 800 });
    }
  }, [sourceCity, destCity, mapLoaded]);

  // ── Route fetching ────────────────────────────────────────────────────────

  useEffect(() => {
    const m = mapRef.current;
    if (!m || !mapLoaded || !sourceCity || !destCity) {
      setRouteData(null);
      overlayRef.current?.setProps({ layers: [] });
      return;
    }

    const src = portCities[sourceCity];
    const dst = portCities[destCity];
    if (!src || !dst) return;

    let cancelled = false;
    setIsLoading(true);

    (async () => {
      try {
        const res = await fetch("/api/v1/routing/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            origin:      [src.lng, src.lat],
            destination: [dst.lng, dst.lat],
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: RouteCalculationResponse = await res.json();
        if (!cancelled) setRouteData(data);
      } catch (err) {
        if (!cancelled) console.error("[MapView] Route fetch error:", err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [sourceCity, destCity, mapLoaded]);

  // ── Deck.gl layer sync ────────────────────────────────────────────────────

  useEffect(() => {
    if (!overlayRef.current) return;

    if (!routeData) {
      overlayRef.current.setProps({ layers: [] });
      return;
    }

    const coords = routeData.route.geometry.coordinates as [number, number][];
    overlayRef.current.setProps({ layers: buildRouteLayers(coords) });
  }, [routeData]);

  // ── Chokepoint marker screen-projection ──────────────────────────────────

  const updateMarkerPositions = useCallback(() => {
    const m = mapRef.current;
    if (!m || !routeData?.detectedChokepoints.length) {
      setMarkerPositions([]);
      return;
    }
    setMarkerPositions(
      routeData.detectedChokepoints.map((cp) => {
        const { x, y } = m.project(cp.center as [number, number]);
        return { id: cp.id, name: cp.name, severity: cp.severity, x, y };
      })
    );
  }, [routeData]);

  useEffect(() => {
    const m = mapRef.current;
    if (!m || !mapLoaded) return;
    m.on("move",   updateMarkerPositions);
    m.on("zoom",   updateMarkerPositions);
    m.on("resize", updateMarkerPositions);
    updateMarkerPositions();
    return () => {
      m.off("move",   updateMarkerPositions);
      m.off("zoom",   updateMarkerPositions);
      m.off("resize", updateMarkerPositions);
    };
  }, [mapLoaded, updateMarkerPositions]);

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-white/5 ${className}`}>
      {/* Base map */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* ── Chokepoint pulsing markers (Framer Motion) ── */}
      <AnimatePresence>
        {markerPositions.map((marker) => {
          const colors = SEVERITY_COLORS[marker.severity];
          return (
            <div
              key={marker.id}
              className="absolute pointer-events-none z-10"
              style={{ left: marker.x, top: marker.y, transform: "translate(-50%, -50%)" }}
            >
              {/* Expanding ring — outer */}
              <motion.div
                className={`absolute rounded-full border-2 ${colors.ring}`}
                initial={{ scale: 0.6, opacity: 0.9 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                style={{ width: 20, height: 20, marginLeft: -10, marginTop: -10 }}
              />
              {/* Expanding ring — inner, offset phase */}
              <motion.div
                className={`absolute rounded-full border ${colors.ring}`}
                initial={{ scale: 0.6, opacity: 0.7 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
                style={{ width: 20, height: 20, marginLeft: -10, marginTop: -10 }}
              />
              {/* Solid core dot */}
              <div
                className={`relative w-3 h-3 rounded-full ${colors.dot}`}
                style={{ boxShadow: SEVERITY_SHADOW[marker.severity] }}
              />
              {/* Name label */}
              <div
                className={`absolute left-4 top-[-6px] whitespace-nowrap text-[10px] font-bold tracking-wide
                            ${colors.label} bg-black/85 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10`}
              >
                <AlertTriangle className="inline-block w-2.5 h-2.5 mr-1 -mt-0.5" />
                {marker.name}
              </div>
            </div>
          );
        })}
      </AnimatePresence>

      {/* ── Loading spinner ── */}
      {(!mapLoaded || isLoading) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20 gap-3">
          <Compass className="w-8 h-8 text-blue-400 animate-spin" />
          {isLoading && mapLoaded && (
            <span className="text-[11px] text-blue-400/70 font-mono tracking-widest uppercase">
              Calculating route…
            </span>
          )}
        </div>
      )}

      {/* ── Empty state ── */}
      {!hideEmptyOverlay && !sourceCity && !destCity && mapLoaded && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]/80 pointer-events-none z-10">
          <p className="text-sm text-[#52525b] text-center leading-relaxed">
            Select source and destination
            <br />
            ports in the right panel →
          </p>
        </div>
      )}

      {/* ── Chokepoint legend (shows when route has detected chokepoints) ── */}
      {routeData && routeData.detectedChokepoints.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-4 left-4 z-10 bg-black/85 backdrop-blur-md border border-white/10
                     rounded-xl p-3 max-w-[260px]"
        >
          <div className="text-[10px] text-[#52525b] uppercase font-semibold tracking-wider mb-2">
            Detected chokepoints ({routeData.detectedChokepoints.length})
          </div>
          <ul className="space-y-1.5">
            {routeData.detectedChokepoints.map((cp) => {
              const colors = SEVERITY_COLORS[cp.severity];
              return (
                <li key={cp.id} className="flex items-start gap-2">
                  <span className={`mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                  <div>
                    <div className={`text-[11px] font-bold ${colors.label}`}>{cp.name}</div>
                    <div className="text-[10px] text-[#52525b] leading-tight">{cp.description}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}

      {/* ── Dark MapLibre control overrides ── */}
      <style jsx global>{`
        .maplibregl-popup-content {
          background: rgba(9,9,11,0.95) !important;
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 10px !important;
          padding: 8px 12px !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5) !important;
        }
        .maplibregl-popup-tip { border-top-color: rgba(9,9,11,0.95) !important; }
        .maplibregl-popup-close-button { color: rgba(255,255,255,0.4) !important; }
        .maplibregl-ctrl-group {
          background: rgba(9,9,11,0.9) !important;
          backdrop-filter: blur(8px) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 10px !important;
        }
        .maplibregl-ctrl-group button { border-bottom: 1px solid rgba(255,255,255,0.05) !important; }
        .maplibregl-ctrl-group button span { filter: invert(1) !important; }
      `}</style>
    </div>
  );
}
