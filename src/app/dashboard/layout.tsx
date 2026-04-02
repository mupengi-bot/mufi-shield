"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  Activity,
  ShieldCheck,
  FileText,
  Search,
  Bell,
  User,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/agents", label: "Agents", icon: Bot },
  { href: "/dashboard/events", label: "Events", icon: Activity },
  { href: "/dashboard/policies", label: "Policies", icon: ShieldCheck },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-[#0a0a0f] text-[#e4e4e7]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#1e1e2e] flex flex-col">
        <div className="p-6 border-b border-[#1e1e2e]">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#00ff88]/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#00ff88]" />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight">MUFI Shield</h1>
              <p className="text-[10px] text-[#71717a] font-mono">
                SECURITY MONITOR
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all",
                  isActive
                    ? "bg-[#00ff88]/10 text-[#00ff88]"
                    : "text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#111118]"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1e1e2e]">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-[#111118] flex items-center justify-center text-xs">
              🐧
            </div>
            <div>
              <p className="text-xs font-medium">무펭이</p>
              <p className="text-[10px] text-[#71717a]">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 border-b border-[#1e1e2e] flex items-center justify-between px-6">
          <div className="flex items-center gap-2 bg-[#111118] rounded-xl px-3 py-1.5 w-80">
            <Search className="w-4 h-4 text-[#71717a]" />
            <input
              type="text"
              placeholder="이벤트, 에이전트 검색..."
              className="bg-transparent text-sm outline-none flex-1 placeholder:text-[#71717a]"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl hover:bg-[#111118] transition-colors">
              <Bell className="w-4 h-4 text-[#71717a]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#ff3b30] rounded-full" />
            </button>
            <button className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#111118] transition-colors">
              <User className="w-4 h-4 text-[#71717a]" />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
