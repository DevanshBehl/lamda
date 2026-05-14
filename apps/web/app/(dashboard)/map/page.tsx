"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Input } from "@/components/ui/input";
import { MapPin, ArrowDown, Cpu, Compass, ChevronDown, Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PortCity {
  name: string;
  country: string;
  lng: number;
  lat: number;
  region: string;
}

const portCities: Record<string, PortCity> = {
  // Asia Pacific
  shanghai: { name: "Shanghai", country: "China", lng: 121.4737, lat: 31.2304, region: "Asia Pacific" },
  singapore: { name: "Singapore", country: "Singapore", lng: 103.8198, lat: 1.3521, region: "Asia Pacific" },
  shenzhen: { name: "Shenzhen", country: "China", lng: 114.0579, lat: 22.5431, region: "Asia Pacific" },
  ningbo: { name: "Ningbo-Zhoushan", country: "China", lng: 121.5440, lat: 29.8683, region: "Asia Pacific" },
  guangzhou: { name: "Guangzhou", country: "China", lng: 113.2644, lat: 23.1291, region: "Asia Pacific" },
  qingdao: { name: "Qingdao", country: "China", lng: 120.3826, lat: 36.0671, region: "Asia Pacific" },
  busan: { name: "Busan", country: "South Korea", lng: 129.0756, lat: 35.1796, region: "Asia Pacific" },
  "hong kong": { name: "Hong Kong", country: "China", lng: 114.1694, lat: 22.3193, region: "Asia Pacific" },
  tokyo: { name: "Tokyo", country: "Japan", lng: 139.6917, lat: 35.6895, region: "Asia Pacific" },
  yokohama: { name: "Yokohama", country: "Japan", lng: 139.6380, lat: 35.4437, region: "Asia Pacific" },
  kobe: { name: "Kobe", country: "Japan", lng: 135.1955, lat: 34.6901, region: "Asia Pacific" },
  kaohsiung: { name: "Kaohsiung", country: "Taiwan", lng: 120.3014, lat: 22.6273, region: "Asia Pacific" },
  "ho chi minh": { name: "Ho Chi Minh City", country: "Vietnam", lng: 106.6297, lat: 10.8231, region: "Asia Pacific" },
  jakarta: { name: "Tanjung Priok", country: "Indonesia", lng: 106.8880, lat: -6.0969, region: "Asia Pacific" },
  "port klang": { name: "Port Klang", country: "Malaysia", lng: 101.3904, lat: 2.9984, region: "Asia Pacific" },
  laem_chabang: { name: "Laem Chabang", country: "Thailand", lng: 100.8836, lat: 13.0831, region: "Asia Pacific" },
  manila: { name: "Manila", country: "Philippines", lng: 120.9842, lat: 14.5995, region: "Asia Pacific" },
  colombo: { name: "Colombo", country: "Sri Lanka", lng: 79.8612, lat: 6.9271, region: "Asia Pacific" },
  sydney: { name: "Sydney", country: "Australia", lng: 151.2093, lat: -33.8688, region: "Asia Pacific" },
  melbourne: { name: "Melbourne", country: "Australia", lng: 144.9631, lat: -37.8136, region: "Asia Pacific" },

  // South Asia & Middle East
  mumbai: { name: "Mumbai (JNPT)", country: "India", lng: 72.8777, lat: 19.0760, region: "South Asia" },
  chennai: { name: "Chennai", country: "India", lng: 80.2707, lat: 13.0827, region: "South Asia" },
  mundra: { name: "Mundra", country: "India", lng: 69.7196, lat: 22.8396, region: "South Asia" },
  dubai: { name: "Jebel Ali", country: "UAE", lng: 55.0272, lat: 25.0104, region: "Middle East" },
  "abu dhabi": { name: "Khalifa Port", country: "UAE", lng: 54.6469, lat: 24.8131, region: "Middle East" },
  jeddah: { name: "Jeddah", country: "Saudi Arabia", lng: 39.1885, lat: 21.4858, region: "Middle East" },
  salalah: { name: "Salalah", country: "Oman", lng: 54.0924, lat: 16.9396, region: "Middle East" },
  karachi: { name: "Karachi", country: "Pakistan", lng: 67.0011, lat: 24.8607, region: "South Asia" },

  // Europe
  rotterdam: { name: "Rotterdam", country: "Netherlands", lng: 4.4777, lat: 51.9244, region: "Europe" },
  antwerp: { name: "Antwerp", country: "Belgium", lng: 4.4025, lat: 51.2194, region: "Europe" },
  hamburg: { name: "Hamburg", country: "Germany", lng: 9.9937, lat: 53.5511, region: "Europe" },
  bremerhaven: { name: "Bremerhaven", country: "Germany", lng: 8.5809, lat: 53.5396, region: "Europe" },
  felixstowe: { name: "Felixstowe", country: "UK", lng: 1.3509, lat: 51.9536, region: "Europe" },
  london: { name: "London Gateway", country: "UK", lng: 0.4784, lat: 51.4858, region: "Europe" },
  piraeus: { name: "Piraeus", country: "Greece", lng: 23.6353, lat: 37.9475, region: "Europe" },
  valencia: { name: "Valencia", country: "Spain", lng: -0.3240, lat: 39.4490, region: "Europe" },
  barcelona: { name: "Barcelona", country: "Spain", lng: 2.1734, lat: 41.3851, region: "Europe" },
  algeciras: { name: "Algeciras", country: "Spain", lng: -5.4536, lat: 36.1408, region: "Europe" },
  "le havre": { name: "Le Havre", country: "France", lng: 0.1079, lat: 49.4944, region: "Europe" },
  marseille: { name: "Marseille", country: "France", lng: 5.3698, lat: 43.2965, region: "Europe" },
  genoa: { name: "Genoa", country: "Italy", lng: 8.9463, lat: 44.4056, region: "Europe" },
  gioia_tauro: { name: "Gioia Tauro", country: "Italy", lng: 15.8957, lat: 38.4318, region: "Europe" },
  gdansk: { name: "Gdańsk", country: "Poland", lng: 18.6466, lat: 54.3520, region: "Europe" },
  gothenburg: { name: "Gothenburg", country: "Sweden", lng: 11.9746, lat: 57.7089, region: "Europe" },

  // Africa
  "tanger med": { name: "Tanger Med", country: "Morocco", lng: -5.7973, lat: 35.8854, region: "Africa" },
  "port said": { name: "Port Said", country: "Egypt", lng: 32.3019, lat: 31.2565, region: "Africa" },
  durban: { name: "Durban", country: "South Africa", lng: 31.0218, lat: -29.8587, region: "Africa" },
  "cape town": { name: "Cape Town", country: "South Africa", lng: 18.4241, lat: -33.9249, region: "Africa" },
  lagos: { name: "Lagos (Apapa)", country: "Nigeria", lng: 3.3792, lat: 6.5244, region: "Africa" },
  mombasa: { name: "Mombasa", country: "Kenya", lng: 39.6682, lat: -4.0435, region: "Africa" },
  djibouti: { name: "Djibouti", country: "Djibouti", lng: 43.1456, lat: 11.5721, region: "Africa" },

  // Americas
  "los angeles": { name: "Los Angeles/Long Beach", country: "USA", lng: -118.2437, lat: 33.7397, region: "North America" },
  "new york": { name: "New York/New Jersey", country: "USA", lng: -74.0060, lat: 40.7128, region: "North America" },
  savannah: { name: "Savannah", country: "USA", lng: -81.0998, lat: 32.0809, region: "North America" },
  houston: { name: "Houston", country: "USA", lng: -95.2699, lat: 29.7452, region: "North America" },
  seattle: { name: "Seattle/Tacoma", country: "USA", lng: -122.3321, lat: 47.6062, region: "North America" },
  vancouver: { name: "Vancouver", country: "Canada", lng: -123.1216, lat: 49.2827, region: "North America" },
  montreal: { name: "Montreal", country: "Canada", lng: -73.5673, lat: 45.5017, region: "North America" },
  colon: { name: "Colón", country: "Panama", lng: -79.9046, lat: 9.3547, region: "Central America" },
  balboa: { name: "Balboa", country: "Panama", lng: -79.5629, lat: 8.9574, region: "Central America" },
  manzanillo: { name: "Manzanillo", country: "Mexico", lng: -104.3188, lat: 19.1138, region: "Central America" },
  santos: { name: "Santos", country: "Brazil", lng: -46.3289, lat: -23.9608, region: "South America" },
  "buenos aires": { name: "Buenos Aires", country: "Argentina", lng: -58.3816, lat: -34.6037, region: "South America" },
  callao: { name: "Callao", country: "Peru", lng: -77.1456, lat: -12.0565, region: "South America" },
  cartagena: { name: "Cartagena", country: "Colombia", lng: -75.5144, lat: 10.3910, region: "South America" },
};

function generateArc(start: [number, number], end: [number, number], n: number): [number, number][] {
  const pts: [number, number][] = [];
  const elev = Math.abs(end[0] - start[0]) * 0.15;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t + Math.sin(Math.PI * t) * elev]);
  }
  return pts;
}

// --- Searchable Port Dropdown ---
function PortDropdown({
  value,
  onChange,
  placeholder,
  markerColor,
  label,
}: {
  value: string;
  onChange: (key: string) => void;
  placeholder: string;
  markerColor: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = value ? portCities[value] : null;
  const filtered = Object.entries(portCities).filter(([key, city]) => {
    const q = search.toLowerCase();
    return !q || key.includes(q) || city.name.toLowerCase().includes(q) || city.country.toLowerCase().includes(q) || city.region.toLowerCase().includes(q);
  });

  // Group by region
  const grouped: Record<string, [string, PortCity][]> = {};
  filtered.forEach((entry) => {
    const region = entry[1].region;
    if (!grouped[region]) grouped[region] = [];
    grouped[region].push(entry);
  });

  return (
    <div ref={ref} className="relative">
      <div className="bg-[#18181b] rounded-2xl p-4 border border-white/5 hover:border-white/15 transition-all">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-3 w-3" style={{ color: markerColor }} />
          <span className="text-xs text-[#71717a]">{label}</span>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between bg-[#09090b] border border-white/5 rounded-xl px-3 h-10 text-sm hover:border-white/15 transition-all"
        >
          {selected ? (
            <span className="text-white truncate">{selected.name}, {selected.country}</span>
          ) : (
            <span className="text-[#3f3f46]">{placeholder}</span>
          )}
          <div className="flex items-center gap-1">
            {selected && (
              <span
                onClick={(e) => { e.stopPropagation(); onChange(""); setOpen(false); }}
                className="text-[#52525b] hover:text-white p-0.5 rounded transition-colors"
              >
                <X className="h-3 w-3" />
              </span>
            )}
            <ChevronDown className={cn("h-4 w-4 text-[#52525b] transition-transform", open && "rotate-180")} />
          </div>
        </button>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-1 z-50 bg-[#09090b] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden">
          {/* Search */}
          <div className="p-2 border-b border-[#1f1f22]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#52525b]" />
              <input
                autoFocus
                placeholder="Search ports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 pl-9 pr-3 bg-[#18181b] border border-white/5 rounded-xl text-sm text-white placeholder:text-[#3f3f46] outline-none focus:border-white/15"
              />
            </div>
          </div>
          {/* Options */}
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {Object.keys(grouped).length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-[#52525b]">No ports found</div>
            ) : (
              Object.entries(grouped).map(([region, cities]) => (
                <div key={region}>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-[#52525b] uppercase tracking-wider bg-[#0a0a0c] sticky top-0">{region}</div>
                  {cities.map(([key, city]) => (
                    <button
                      key={key}
                      onClick={() => { onChange(key); setOpen(false); setSearch(""); }}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-[#18181b] transition-colors",
                        value === key && "bg-[#18181b]"
                      )}
                    >
                      <div>
                        <div className="text-sm text-white">{city.name}</div>
                        <div className="text-[10px] text-[#52525b]">{city.country}</div>
                      </div>
                      {value === key && <div className="h-1.5 w-1.5 rounded-full" style={{ background: markerColor }} />}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [sourceCity, setSourceCity] = useState("");
  const [destCity, setDestCity] = useState("");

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
    return () => { map.current?.remove(); map.current = null; };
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
        data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: generateArc(points[0], points[1], 50) } },
      });
      m.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#6366f1", "line-width": 3, "line-opacity": 0.8, "line-dasharray": [2, 2] },
      });
      const bounds = new maplibregl.LngLatBounds();
      bounds.extend(points[0]);
      bounds.extend(points[1]);
      m.fitBounds(bounds, { padding: 80, duration: 1000 });
    } else if (points.length === 1) {
      m.flyTo({ center: points[0], zoom: 5, duration: 1000 });
    }
  }, [sourceCity, destCity, mapLoaded]);

  return (
    <div className="flex h-full bg-black">
      {/* Map */}
      <div className="flex-1 relative min-h-0">
        <div ref={mapContainer} className="w-full h-full" />
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
            <Compass className="w-8 h-8 text-indigo-400 animate-spin" />
          </div>
        )}
        {!sourceCity && !destCity && mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]/80 pointer-events-none z-10">
            <p className="text-sm text-[#52525b] text-center">
              Select source and destination<br />ports in the control panel →
            </p>
          </div>
        )}
      </div>

      {/* Right Panel */}
      <aside className="w-80 border-l border-[#1f1f22] bg-background flex flex-col p-6 overflow-y-auto custom-scrollbar">
        <h3 className="text-lg font-bold text-white mb-1">Route Map</h3>
        <p className="text-xs text-[#52525b] mb-6">Visualize shipping routes between ports</p>

        <div className="flex items-center justify-between mb-6 px-1">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-[#18181b] rounded-lg flex items-center justify-center border border-white/5">
              <Cpu className="h-4 w-4 text-indigo-400" />
            </div>
            <div>
              <div className="text-[10px] text-[#52525b] font-medium uppercase">Global Ports</div>
              <div className="text-sm font-bold text-white">{Object.keys(portCities).length} Cities</div>
            </div>
          </div>
        </div>

        {/* Port Selection Dropdowns */}
        <div className="space-y-3 mb-6">
          <PortDropdown
            value={sourceCity}
            onChange={setSourceCity}
            placeholder="Select source port..."
            markerColor="#22c55e"
            label="Source Port"
          />

          <div className="relative flex justify-center -my-5 z-20">
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="h-8 w-8 rounded-full bg-[#27272a] border-4 border-background flex items-center justify-center shadow-lg"
            >
              <ArrowDown className="h-4 w-4 text-indigo-400" />
            </motion.div>
          </div>

          <PortDropdown
            value={destCity}
            onChange={setDestCity}
            placeholder="Select destination port..."
            markerColor="#ef4444"
            label="Destination Port"
          />
        </div>

        {/* Route Info */}
        {sourceCity && destCity && portCities[sourceCity] && portCities[destCity] && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl bg-[#18181b] border border-white/5 p-4"
          >
            <div className="text-[10px] text-[#52525b] uppercase tracking-wider font-medium mb-3">Route Summary</div>
            <div className="flex items-center gap-2 text-sm text-white mb-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              {portCities[sourceCity].name}, {portCities[sourceCity].country}
            </div>
            <div className="ml-1 border-l border-dashed border-[#27272a] h-4" />
            <div className="flex items-center gap-2 text-sm text-white">
              <div className="h-2 w-2 rounded-full bg-red-500" />
              {portCities[destCity].name}, {portCities[destCity].country}
            </div>
          </motion.div>
        )}
      </aside>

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
