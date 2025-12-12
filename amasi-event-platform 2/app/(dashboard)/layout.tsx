"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Calendar,
  Users,
  GraduationCap,
  Package,
  FileCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Menu,
  X,
  User,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Navigation items
const navigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Events", href: "/dashboard/events", icon: Calendar },
  { title: "Participants", href: "/dashboard/participants", icon: Users },
  { title: "Convocation", href: "/dashboard/convocation", icon: GraduationCap, badge: "Active" },
  { title: "Dispatch", href: "/dashboard/dispatch", icon: Package },
  { title: "Certificates", href: "/dashboard/certificates", icon: FileCheck },
];

const bottomNav = [
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
  { title: "Help", href: "/dashboard/help", icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
            >
              {/* Mobile Sidebar */}
              <aside className="h-full w-[280px] flex flex-col bg-gradient-to-b from-[#1a1f37] via-[#1a1f37] to-[#252b42]">
                {/* Logo */}
                <div className="h-[72px] flex items-center justify-between px-6 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <div>
                      <h1 className="text-white font-bold text-lg">AMASI</h1>
                      <p className="text-slate-400 text-xs">Event Platform</p>
                    </div>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="p-2 text-slate-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* User */}
                <div className="px-4 py-5 border-b border-white/5">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">BA</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Brooklyn Alice</p>
                      <p className="text-slate-400 text-xs">Admin</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                  <p className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pages</p>
                  {navigation.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                          isActive
                            ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium text-sm">{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto px-2 py-0.5 text-[10px] font-semibold bg-green-500 text-white rounded">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>

                {/* Bottom nav */}
                <div className="px-3 pb-4 space-y-1 border-t border-white/5 pt-4">
                  {bottomNav.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-all"
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium text-sm">{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </aside>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:flex lg:flex-col",
          "bg-gradient-to-b from-[#1a1f37] via-[#1a1f37] to-[#252b42]",
          "shadow-xl transition-all duration-300",
          collapsed ? "w-20" : "w-[280px]"
        )}
      >
        {/* Logo */}
        <div className="h-[72px] flex items-center px-6 border-b border-white/5">
          {collapsed ? (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg mx-auto">
              <span className="text-white font-bold text-lg">A</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">AMASI</h1>
                <p className="text-slate-400 text-xs">Event Platform</p>
              </div>
            </div>
          )}
        </div>

        {/* User */}
        {!collapsed && (
          <div className="px-4 py-5 border-b border-white/5">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">BA</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">Brooklyn Alice</p>
                <p className="text-slate-400 text-xs">Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {!collapsed && (
            <p className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pages</p>
          )}
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative",
                  isActive
                    ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="font-medium text-sm">{item.title}</span>
                    {item.badge && (
                      <span className="ml-auto px-2 py-0.5 text-[10px] font-semibold bg-green-500 text-white rounded">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible whitespace-nowrap z-50 shadow-lg">
                    {item.title}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 space-y-1 border-t border-white/5 pt-4">
          {bottomNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-all group relative"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="font-medium text-sm">{item.title}</span>}
                {collapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            );
          })}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mt-2 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-all"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className={cn(
        "min-h-screen transition-all duration-300",
        collapsed ? "lg:pl-20" : "lg:pl-[280px]"
      )}>
        {/* Header */}
        <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-40">
          <div className="h-full flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-slate-400">Pages</span>
                <span className="text-slate-400">/</span>
                <span className="text-slate-600 font-medium">
                  {(() => {
                    const segment = pathname.split("/").pop() || "dashboard";
                    return segment.charAt(0).toUpperCase() + segment.slice(1);
                  })()}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "hidden md:flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all",
                  searchFocused
                    ? "border-teal-500 bg-white shadow ring-2 ring-teal-500/20"
                    : "border-slate-200 bg-slate-50"
                )}
              >
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search here"
                  className="bg-transparent border-none outline-none text-sm w-48 placeholder:text-slate-400"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>

              <button className="relative p-2.5 rounded-lg text-slate-600 hover:bg-slate-100">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <button className="p-2.5 rounded-lg text-slate-600 hover:bg-slate-100">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-lg text-slate-600 hover:bg-slate-100">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="px-6 py-4 border-t border-slate-200/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} AMASI. Made with ❤️</p>
            <div className="flex items-center gap-4">
              <Link href="#" className="hover:text-teal-600">About</Link>
              <Link href="#" className="hover:text-teal-600">Blog</Link>
              <Link href="#" className="hover:text-teal-600">License</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
