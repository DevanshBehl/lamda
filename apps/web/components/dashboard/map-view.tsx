"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass } from "lucide-react";
import { portCities } from "@/lib/ports";

function generateArc(start: [number, number], end: [number, number], n: number): [number, number][] {
  const pts: [number, number][] = [];
  const elev = Math.abs(end[0] - start[0]) * 0.15;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([
      start[0] + (end[0] - start[0]) * t,
      start[1] + (end[1] - start[1]) * t + Math.sin(Math.PI * t) * elev,
    ]);
  }
  return pts;
}

interface MapViewProps {
  sourceCity: string;
  destCity: string;
  className?: string;
  hideEmptyOverlay?: boolean;
}

export function MapView({ sourceCity, destCity, className = "", hideEmptyOverlay = false }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;
    map.current = new maplibregl.Map({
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
        layers: [{ id: "carto-dark-layer", type: "raster", source: "carto-dark", minzoom: 0, maxzoom: 19 }],
      },
      center: [50, 25],
      zoom: 1.5,
    });
    map.current.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    map.current.on("load", () => setMapLoaded(true));
    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (!map.current || !mapLoaded) return;
    const m = map.current;

    document.querySelectorAll(".city-marker").forEach((el) => el.remove());
    if (m.getLayer("route-line")) m.removeLayer("route-line");
    if (m.getSource("route")) m.removeSource("route");

    const src = portCities[sourceCity];
    const dst = portCities[destCity];
    if (!src && !dst) return;

    const points: [number, number][] = [];
    [
      { c: src, color: "#22c55e" },
      { c: dst, color: "#ef4444" },
    ].forEach(({ c, color }) => {
      if (!c) return;
      const el = document.createElement("div");
      el.className = "city-marker";
      el.style.cssText = `width:14px;height:14px;background:${color};border:2px solid white;border-radius:50%;box-shadow:0 0 10px ${color}80;`;
      new maplibregl.Marker({ element: el })
        .setLngLat([c.lng, c.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 15 }).setHTML(
            `<div style="font-family:Inter,sans-serif;padding:4px"><div style="font-weight:600;font-size:13px;color:#e2e8f0">${c.name}</div><div style="font-size:11px;color:#a1a1aa">${c.country}</div></div>`
          )
        )
        .addTo(m);
      points.push([c.lng, c.lat]);
    });

    if (points.length === 2) {
      m.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: generateArc(points[0]!, points[1]!, 50) },
        },
      });
      m.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#6366f1", "line-width": 3, "line-opacity": 0.8, "line-dasharray": [2, 2] },
      });
      const bounds = new maplibregl.LngLatBounds();
      bounds.extend(points[0]!);
      bounds.extend(points[1]!);
      m.fitBounds(bounds, { padding: 80, duration: 1000 });
    } else if (points.length === 1) {
      m.flyTo({ center: points[0]!, zoom: 5, duration: 1000 });
    }
  }, [sourceCity, destCity, mapLoaded]);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-white/5 ${className}`}>
      <div ref={mapContainer} className="w-full h-full" />
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
          <Compass className="w-8 h-8 text-indigo-400 animate-spin" />
        </div>
      )}
      {!hideEmptyOverlay && !sourceCity && !destCity && mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]/80 pointer-events-none z-10">
          <p className="text-sm text-[#52525b] text-center">
            Select source and destination<br />ports in the right panel →
          </p>
        </div>
      )}

      {/* MapLibre dark popup styles */}
      <style jsx global>{`
        .maplibregl-popup-content { background: rgba(9,9,11,0.95)!important; backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.1)!important; border-radius: 10px!important; padding: 8px 12px!important; box-shadow: 0 8px 32px rgba(0,0,0,0.4)!important; }
        .maplibregl-popup-tip { border-top-color: rgba(9,9,11,0.95)!important; }
        .maplibregl-popup-close-button { color: rgba(255,255,255,0.4)!important; }
        .maplibregl-ctrl-group { background: rgba(9,9,11,0.9)!important; backdrop-filter: blur(8px)!important; border: 1px solid rgba(255,255,255,0.1)!important; border-radius: 10px!important; }
        .maplibregl-ctrl-group button { border-bottom: 1px solid rgba(255,255,255,0.05)!important; }
        .maplibregl-ctrl-group button span { filter: invert(1)!important; }
      `}</style>
    </div>
  );
}
