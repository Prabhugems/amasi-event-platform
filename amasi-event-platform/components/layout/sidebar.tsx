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
  ChevronDown,
  ChevronRight,
  HelpCircle,
  LogOut,
  BarChart3,
  UserCog,
  Building2,
  Printer,
  Mail,
  QrCode,
  ClipboardList,
  ChevronLeft,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Types
interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  badgeColor?: "default" | "success" | "warning" | "error";
}

interface NavSection {
  section: string;
  items: NavItem[];
}

// Navigation structure with nested items
const navigation: NavSection[] = [
  {
    section: "Dashboards",
    items: [
      {
        title: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
      },
    ],
  },
  {
    section: "Events",
    items: [
      {
        title: "All Events",
        href: "/dashboard/events",
        icon: Calendar,
        badge: "3",
      },
      {
        title: "Participants",
        href: "/dashboard/participants",
        icon: Users,
      },
      {
        title: "Check-in Kiosk",
        href: "/dashboard/checkin",
        icon: QrCode,
      },
      {
        title: "Badges",
        href: "/dashboard/badges",
        icon: Printer,
      },
    ],
  },
  {
    section: "Convocation",
    items: [
      {
        title: "Master List",
        href: "/dashboard/convocation",
        icon: GraduationCap,
        badge: "Active",
        badgeColor: "success",
      },
      {
        title: "Dispatch Queue",
        href: "/dashboard/dispatch",
        icon: Package,
        badge: "42",
        badgeColor: "warning",
      },
      {
        title: "Certificates",
        href: "/dashboard/certificates",
        icon: FileCheck,
      },
      {
        title: "Address Forms",
        href: "/dashboard/forms",
        icon: ClipboardList,
      },
    ],
  },
  {
    section: "Settings",
    items: [
      {
        title: "Organization",
        href: "/dashboard/settings/organization",
        icon: Building2,
      },
      {
        title: "Users & Roles",
        href: "/dashboard/settings/users",
        icon: UserCog,
      },
      {
        title: "Email Templates",
        href: "/dashboard/settings/email",
        icon: Mail,
      },
      {
        title: "System",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile?: boolean;
  onCloseMobile?: () => void;
}

// Badge component for sidebar items
function SidebarBadge({ 
  children, 
  color = "default" 
}: { 
  children: React.ReactNode; 
  color?: "default" | "success" | "warning" | "error";
}) {
  const colors = {
    default: "bg-white/20 text-white",
    success: "bg-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/20 text-amber-400",
    error: "bg-red-500/20 text-red-400",
  };

  return (
    <span className={cn(
      "px-2 py-0.5 text-xs font-medium rounded-full",
      colors[color]
    )}>
      {children}
    </span>
  );
}

// Collapsible section component
function NavSectionComponent({
  section,
  items,
  collapsed,
  isMobile,
  onNavigate,
}: {
  section: string;
  items: NavItem[];
  collapsed: boolean;
  isMobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);
  const hasActiveItem = items.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  const showExpanded = !collapsed || isMobile;

  return (
    <div className="mb-4">
      {/* Section Header */}
      {showExpanded && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-slate-300 transition-colors"
        >
          <span>{section}</span>
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              !isExpanded && "-rotate-90"
            )}
          />
        </button>
      )}

      {/* Section Items */}
      <AnimatePresence initial={false}>
        {(isExpanded || collapsed) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-1 px-3">
              {items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                      isActive
                        ? "bg-gradient-to-r from-primary to-teal-500 text-white shadow-lg shadow-primary/25"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 bg-gradient-to-r from-primary to-teal-500 rounded-xl -z-10"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}

                    <Icon
                      className={cn(
                        "w-5 h-5 flex-shrink-0 transition-transform duration-200",
                        !isActive && "group-hover:scale-110"
                      )}
                    />

                    {showExpanded && (
                      <>
                        <span className="font-medium flex-1 truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <SidebarBadge color={item.badgeColor}>
                            {item.badge}
                          </SidebarBadge>
                        )}
                      </>
                    )}

                    {/* Tooltip for collapsed state */}
                    {collapsed && !isMobile && (
                      <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
                        {item.title}
                        {item.badge && (
                          <span className="ml-2 px-1.5 py-0.5 text-xs bg-white/20 rounded">
                            {item.badge}
                          </span>
                        )}
                        {/* Arrow */}
                        <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45" />
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Sidebar({ collapsed, onToggle, isMobile, onCloseMobile }: SidebarProps) {
  const showExpanded = !collapsed || isMobile;

  return (
    <aside
      className={cn(
        "h-full flex flex-col transition-all duration-300 ease-in-out",
        "bg-[#1a1f37] text-white",
        collapsed && !isMobile ? "w-20" : "w-72"
      )}
    >
      {/* Logo Header */}
      <div className={cn(
        "h-16 flex items-center border-b border-white/10",
        showExpanded ? "px-6 justify-between" : "px-4 justify-center"
      )}>
        {showExpanded ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">AMASI</h1>
                <p className="text-xs text-slate-400">Event Platform</p>
              </div>
            </div>
            {isMobile && (
              <button
                onClick={onCloseMobile}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
          </>
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-white font-bold text-lg">A</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {navigation.map((nav) => (
          <NavSectionComponent
            key={nav.section}
            section={nav.section}
            items={nav.items}
            collapsed={collapsed}
            isMobile={isMobile}
            onNavigate={onCloseMobile}
          />
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-white/10 p-4">
        {/* Help & Support */}
        {showExpanded && (
          <Link
            href="/dashboard/help"
            className="flex items-center gap-3 px-3 py-2.5 mb-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all duration-200"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="font-medium">Help & Support</span>
          </Link>
        )}

        {/* User Profile */}
        <div className={cn(
          "flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer",
          !showExpanded && "justify-center"
        )}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-semibold text-white shadow-lg">
              AD
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#1a1f37]" />
          </div>
          {showExpanded && (
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">Admin User</p>
              <p className="text-xs text-slate-400 truncate">Super Admin</p>
            </div>
          )}
          {showExpanded && (
            <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
              <LogOut className="w-4 h-4 text-slate-400" />
            </button>
          )}
        </div>

        {/* Collapse Toggle (Desktop only) */}
        {!isMobile && (
          <button
            onClick={onToggle}
            className={cn(
              "mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl",
              "text-slate-400 hover:bg-white/5 hover:text-white transition-all duration-200"
            )}
          >
            <ChevronLeft className={cn(
              "w-5 h-5 transition-transform duration-300",
              collapsed && "rotate-180"
            )} />
            {showExpanded && <span className="text-sm font-medium">Collapse</span>}
          </button>
        )}
      </div>
    </aside>
  );
}
