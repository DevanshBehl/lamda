"use client";

import { Fragment, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search, Download, ChevronDown, ChevronUp, Ship, MapPin,
  Package, ArrowRight, Clock, CheckCircle2, AlertTriangle,
  XCircle, CalendarDays, SlidersHorizontal, ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { shipments } from "@/lib/data";
import type { Shipment } from "@/lib/data";
import { cn } from "@/lib/utils";

const statusConfig = {
  "in-transit": { label: "In Transit", color: "bg-blue-500/15 text-blue-400 border-blue-500/20", icon: Ship },
  delivered: { label: "Delivered", color: "bg-green-500/20 text-green-400 border-green-500/20", icon: CheckCircle2 },
  delayed: { label: "Delayed", color: "bg-amber-500/20 text-amber-400 border-amber-500/20", icon: AlertTriangle },
  cancelled: { label: "Cancelled", color: "bg-red-500/20 text-red-400 border-red-500/20", icon: XCircle },
  scheduled: { label: "Scheduled", color: "bg-violet-500/15 text-violet-400 border-violet-500/20", icon: Clock },
};

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [sortField, setSortField] = useState("departureDate");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const filteredShipments = shipments
    .filter((s) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || s.trackingId.toLowerCase().includes(q) || s.cargo.toLowerCase().includes(q) || s.origin.name.toLowerCase().includes(q) || s.destination.name.toLowerCase().includes(q) || s.vessel.toLowerCase().includes(q);
      return matchesSearch && (statusFilter === "all" || s.status === statusFilter);
    })
    .sort((a, b) => {
      const fA = String(a[sortField as keyof Shipment] || "");
      const fB = String(b[sortField as keyof Shipment] || "");
      return fA.localeCompare(fB) * (sortDirection === "asc" ? 1 : -1);
    });

  const handleSort = (field: string) => {
    if (sortField === field) setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDirection("desc"); }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <ChevronDown className="w-3 h-3 text-[#3f3f46]" />;
    return sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-400" /> : <ChevronDown className="w-3 h-3 text-indigo-400" />;
  };

  return (
    <div className="p-8 bg-black min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Shipment History</h1>
          <p className="text-sm text-[#52525b] mt-1">Track and review all past and current shipments</p>
        </div>
        <Button variant="outline" className="border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white hover:border-white/20 self-start">
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
          <Input placeholder="Search by tracking ID, cargo, port, or vessel..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-11 bg-[#18181b] border-none rounded-2xl text-sm text-white placeholder:text-[#52525b] focus-visible:ring-1 focus-visible:ring-zinc-500 h-11" />
        </div>
        <div className="relative">
          <SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a] pointer-events-none" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="pl-10 pr-8 py-2.5 bg-[#18181b] border border-[#27272a] rounded-2xl text-sm text-[#a1a1aa] focus:outline-none appearance-none cursor-pointer min-w-[160px]">
            <option value="all">All Statuses</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="delayed">Delayed</option>
            <option value="scheduled">Scheduled</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717a] pointer-events-none" />
        </div>
      </div>

      <div className="text-xs text-[#52525b] mb-4">Showing {filteredShipments.length} of {shipments.length} shipments</div>

      {/* Table */}
      <div className="rounded-[2rem] bg-[#09090b] border border-white/5 overflow-hidden hover:border-white/10 transition-all">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-[#52525b] border-b border-[#1f1f22]">
                <th className="px-5 py-4 text-left font-medium cursor-pointer" onClick={() => handleSort("trackingId")}>
                  <div className="flex items-center gap-1.5">Tracking ID <SortIcon field="trackingId" /></div>
                </th>
                <th className="px-5 py-4 text-left font-medium">Cargo</th>
                <th className="px-5 py-4 text-left font-medium">Route</th>
                <th className="px-5 py-4 text-left font-medium cursor-pointer" onClick={() => handleSort("status")}>
                  <div className="flex items-center gap-1.5">Status <SortIcon field="status" /></div>
                </th>
                <th className="px-5 py-4 text-left font-medium cursor-pointer" onClick={() => handleSort("departureDate")}>
                  <div className="flex items-center gap-1.5">Departure <SortIcon field="departureDate" /></div>
                </th>
                <th className="px-5 py-4 text-left font-medium">Progress</th>
                <th className="px-5 py-4 text-left font-medium w-10" />
              </tr>
            </thead>
            <tbody>
              {filteredShipments.map((s) => {
                const cfg = statusConfig[s.status];
                const StatusIcon = cfg.icon;
                const exp = expandedRow === s.id;
                return (
                  <Fragment key={s.id}>
                    <tr onClick={() => setExpandedRow(exp ? null : s.id)} className={cn("cursor-pointer border-b border-[#1f1f22] last:border-0 hover:bg-[#18181b]/50 transition-all", exp && "bg-[#18181b]/50")}>
                      <td className="px-5 py-4"><span className="text-sm font-mono text-indigo-400">{s.trackingId}</span></td>
                      <td className="px-5 py-4">
                        <div className="text-sm text-white">{s.cargo}</div>
                        <div className="text-[10px] text-[#52525b] mt-0.5">{s.weight}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-[#a1a1aa]">
                          {s.origin.name} <ArrowRight className="w-3 h-3 text-[#3f3f46]" /> {s.destination.name}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border", cfg.color)}>
                          <StatusIcon className="w-3 h-3" /> {cfg.label}
                        </span>
                      </td>
                      <td className="px-5 py-4"><span className="text-sm text-[#a1a1aa] font-mono">{s.departureDate}</span></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-[#18181b] rounded-full overflow-hidden w-24">
                            <div className="h-full rounded-full" style={{ width: `${s.progress}%`, background: s.status === "delivered" ? "#22c55e" : s.status === "delayed" ? "#f59e0b" : s.status === "cancelled" ? "#ef4444" : "#6366f1" }} />
                          </div>
                          <span className="text-xs text-[#52525b] font-mono w-8">{s.progress}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4"><ChevronDown className={cn("w-4 h-4 text-[#3f3f46] transition-transform", exp && "rotate-180")} /></td>
                    </tr>
                    {exp && (
                      <tr>
                        <td colSpan={7} className="px-5 py-4 bg-[#09090b]">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                              { icon: Ship, color: "text-indigo-400", label: "Vessel", val: s.vessel, sub: s.carrier },
                              { icon: MapPin, color: "text-green-400", label: "Route", val: s.route.name.split("(")[1]?.replace(")", "") || "Direct", sub: `${s.route.distance.toLocaleString()} nm` },
                              { icon: CalendarDays, color: "text-blue-400", label: "ETA", val: s.estimatedArrival, sub: s.actualArrival ? `Arrived: ${s.actualArrival}` : undefined },
                              { icon: Package, color: "text-amber-400", label: "Safety", val: String(s.route.safetyScore), sub: undefined },
                            ].map((d) => (
                              <div key={d.label} className="rounded-xl bg-[#18181b] border border-white/5 p-3">
                                <div className="flex items-center gap-2 mb-2">
                                  <d.icon className={cn("w-3.5 h-3.5", d.color)} />
                                  <span className="text-[10px] text-[#52525b] uppercase tracking-wider font-medium">{d.label}</span>
                                </div>
                                <div className={cn("text-sm font-bold", d.label === "Safety" ? (Number(d.val) >= 80 ? "text-green-400" : Number(d.val) >= 60 ? "text-amber-400" : "text-red-400") : "text-white")}>{d.val}</div>
                                {d.sub && <div className="text-xs text-[#52525b] mt-0.5">{d.sub}</div>}
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredShipments.length === 0 && (
          <div className="py-16 text-center">
            <Package className="w-10 h-10 text-[#27272a] mx-auto mb-3" />
            <p className="text-sm text-[#52525b]">No shipments found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
