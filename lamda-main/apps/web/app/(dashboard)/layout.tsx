"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  Activity,
  Clock,
  LogOut,
  ChevronLeft,
  Wifi,
  WifiOff,
} from "lucide-react";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://127.0.0.1:8007";

const navItems = [
  { icon: LayoutGrid, label: "Dashboard", href: "/dashboard" },
  { icon: Clock, label: "History", href: "/history" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // ── Backend connection status ──
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null); // null = checking
  const [modelName, setModelName] = useState<string | null>(null);
  const [modelF1, setModelF1] = useState<number | null>(null);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const [healthRes, modelRes] = await Promise.all([
          fetch(`${BACKEND_URL}/health`, { signal: AbortSignal.timeout(4000) }),
          fetch(`${BACKEND_URL}/model/info`, {
            signal: AbortSignal.timeout(4000),
          }),
        ]);
        if (healthRes.ok) {
          setBackendOnline(true);
        } else {
          setBackendOnline(false);
        }
        if (modelRes.ok) {
          const info = await modelRes.json();
          setModelName(info.model_name ?? null);
          setModelF1(info.f1_score ?? null);
        }
      } catch {
        setBackendOnline(false);
        setModelName(null);
        setModelF1(null);
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-background font-sans selection:bg-indigo-500/30 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-background border-r border-[#1f1f22] flex flex-col p-6">
        {/* Logo */}
        <div className="flex items-center justify-between mb-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
                Lamda
              </span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                AI Powered
              </span>
            </div>
          </Link>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex-1 -mx-2 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className="block">
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start h-11 px-3 rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-gradient-to-r from-[#18181b] to-transparent text-white border-l-2 border-indigo-500"
                      : "text-[#a1a1aa] hover:text-white hover:bg-[#18181b]"
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 mr-3 transition-colors",
                      isActive ? "text-indigo-400" : "text-[#71717a] group-hover:text-white"
                    )}
                  />
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-1 h-4 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                  )}
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Backend Status */}
        <div className="mt-4 pt-4 border-t border-[#1f1f22]">
          <div className="flex items-center gap-3 px-1 mb-3">
            <div className="flex items-center gap-2">
              {backendOnline === null ? (
                <span className="h-2 w-2 rounded-full bg-zinc-500 animate-pulse" />
              ) : backendOnline ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <Wifi className="h-3.5 w-3.5 text-green-500" />
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  <WifiOff className="h-3.5 w-3.5 text-red-400" />
                </>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div
                className={cn(
                  "text-[11px] font-semibold truncate",
                  backendOnline === null
                    ? "text-zinc-500"
                    : backendOnline
                      ? "text-green-400"
                      : "text-red-400"
                )}
              >
                {backendOnline === null
                  ? "Checking..."
                  : backendOnline
                    ? "Backend Connected"
                    : "Backend Offline"}
              </div>
              {backendOnline && modelName && (
                <div className="text-[9px] text-[#52525b] truncate">
                  {modelName}
                  {modelF1 != null && ` • F1: ${modelF1.toFixed(3)}`}
                </div>
              )}
              {!backendOnline && backendOnline !== null && (
                <div className="text-[9px] text-[#52525b] truncate">
                  Port 8007 unreachable
                </div>
              )}
            </div>
          </div>

          {/* Logout */}
          <Link href="/login">
            <Button variant="ghost" className="w-full justify-start text-[#a1a1aa] hover:text-red-400 hover:bg-red-500/10">
              <LogOut className="h-5 w-5 mr-3" />
              Log out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="pl-64 flex-1 h-screen overflow-auto">
        {children}
      </main>
    </div>
  );
}
