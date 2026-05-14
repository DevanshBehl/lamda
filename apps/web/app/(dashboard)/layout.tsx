"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  Activity,
  Map,
  Clock,
  LogOut,
  ChevronLeft,
} from "lucide-react";

const navItems = [
  { icon: LayoutGrid, label: "Dashboard", href: "/dashboard" },
  { icon: Map, label: "Map", href: "/map" },
  { icon: Clock, label: "History", href: "/history" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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

        {/* Logout */}
        <div className="mt-4 pt-4 border-t border-[#1f1f22]">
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
