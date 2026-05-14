"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { portCities, type PortCity } from "@/lib/ports";

interface PortDropdownProps {
  value: string;
  onChange: (key: string) => void;
  placeholder: string;
  markerColor: string;
  label: string;
}

export function PortDropdown({ value, onChange, placeholder, markerColor, label }: PortDropdownProps) {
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
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {Object.keys(grouped).length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-[#52525b]">No ports found</div>
            ) : (
              Object.entries(grouped).map(([region, cities]) => (
                <div key={region}>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-[#52525b] uppercase tracking-wider bg-[#0a0a0c] sticky top-0">
                    {region}
                  </div>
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
