"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  Moon,
  Sun,
  ChevronRight,
  Home,
  Settings,
  User,
  LogOut,
  HelpCircle,
  Clock,
  Package,
  FileCheck,
  Users,
  ExternalLink,
  Command,
  LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Breadcrumb mapping for route segments
const breadcrumbLabels: Record<string, string> = {
  dashboard: "Dashboard",
  events: "Events",
  participants: "Participants",
  convocation: "Convocation",
  dispatch: "Dispatch",
  certificates: "Certificates",
  settings: "Settings",
  analytics: "Analytics",
  checkin: "Check-in",
  badges: "Badges",
  forms: "Address Forms",
  organization: "Organization",
  users: "Users & Roles",
  email: "Email Templates",
  help: "Help & Support",
};

// Sample notifications
interface Notification {
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  href: string;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "dispatch",
    title: "42 certificates ready for dispatch",
    description: "Review and process the pending dispatch queue",
    time: "2 min ago",
    unread: true,
    icon: Package,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
    href: "/dashboard/dispatch",
  },
  {
    id: 2,
    type: "submission",
    title: "New address submission",
    description: "Dr. Surabhi Matta submitted address form",
    time: "1 hour ago",
    unread: true,
    icon: FileCheck,
    iconBg: "bg-green-500/10",
    iconColor: "text-green-500",
    href: "/dashboard/convocation",
  },
  {
    id: 3,
    type: "user",
    title: "New participant registered",
    description: "15 new registrations for 120 FMAS",
    time: "3 hours ago",
    unread: false,
    icon: Users,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
    href: "/dashboard/participants",
  },
];

interface NavbarProps {
  onMenuClick: () => void;
}

// Breadcrumb component
function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  // Build breadcrumb items
  const breadcrumbs = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const label = breadcrumbLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    const isLast = index === segments.length - 1;

    return { href, label, isLast };
  });

  return (
    <nav className="hidden sm:flex items-center gap-1 text-sm">
      <Link
        href="/dashboard"
        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>

      {breadcrumbs.map((crumb) => (
        <div key={crumb.href} className="flex items-center gap-1">
          <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
          {crumb.isLast ? (
            <span className="font-medium text-foreground">{crumb.label}</span>
          ) : (
            <Link
              href={crumb.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}

// Search component with command palette style
function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <>
      {/* Search trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "hidden md:flex items-center gap-3 h-10 px-4 rounded-xl",
          "bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800",
          "text-slate-500 dark:text-slate-400 transition-colors",
          "border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
        )}
      >
        <Search className="w-4 h-4" />
        <span className="text-sm">Search...</span>
        <kbd className="hidden lg:flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600">
          <Command className="w-3 h-3" />K
        </kbd>
      </button>

      {/* Mobile search button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setIsOpen(true)}
      >
        <Search className="w-5 h-5" />
      </Button>

      {/* Search modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-xl z-50 p-4"
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="flex items-center gap-3 px-4 border-b border-slate-200 dark:border-slate-800">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search participants, events, certificates..."
                    className="flex-1 h-14 bg-transparent outline-none text-lg placeholder:text-muted-foreground"
                  />
                  <kbd className="px-2 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 rounded">
                    ESC
                  </kbd>
                </div>
                <div className="p-2 max-h-80 overflow-y-auto">
                  {/* Quick actions */}
                  <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Quick Actions
                  </div>
                  {[
                    { label: "View Dispatch Queue", href: "/dashboard/dispatch", icon: Package },
                    { label: "Convocation Master List", href: "/dashboard/convocation", icon: Users },
                    { label: "Generate Certificates", href: "/dashboard/certificates", icon: FileCheck },
                  ].map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <action.icon className="w-4 h-4 text-muted-foreground" />
                      <span>{action.label}</span>
                      <ExternalLink className="w-3 h-3 ml-auto text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Notifications dropdown
function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifs, setNotifs] = useState(initialNotifications);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifs.filter((n) => n.unread).length;

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifs(notifs.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative p-2.5 rounded-xl transition-colors",
          "hover:bg-slate-100 dark:hover:bg-slate-800",
          isOpen && "bg-slate-100 dark:bg-slate-800"
        )}
      >
        <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute right-0 mt-2 w-80 sm:w-96",
              "bg-white dark:bg-slate-900 rounded-2xl shadow-2xl",
              "border border-slate-200 dark:border-slate-800 overflow-hidden z-50"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">Notifications</h3>
                {unreadCount > 0 && (
                  <Badge variant="soft-primary" className="text-xs">
                    {unreadCount} new
                  </Badge>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-primary hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>

            {/* Notifications list */}
            <div className="max-h-80 overflow-y-auto">
              {notifs.map((notif) => {
                const Icon = notif.icon;
                return (
                  <Link
                    key={notif.id}
                    href={notif.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-start gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
                      notif.unread && "bg-primary/5"
                    )}
                  >
                    <div className={cn("p-2 rounded-xl", notif.iconBg)}>
                      <Icon className={cn("w-4 h-4", notif.iconColor)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-sm",
                        notif.unread ? "font-semibold" : "font-medium"
                      )}>
                        {notif.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {notif.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {notif.time}
                      </p>
                    </div>
                    {notif.unread && (
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/dashboard/notifications"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center text-sm text-primary hover:underline"
              >
                View all notifications
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// User dropdown menu
function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { label: "Profile", href: "/dashboard/profile", icon: User },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
    { label: "Help & Support", href: "/dashboard/help", icon: HelpCircle },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-3 p-1.5 pr-3 rounded-xl transition-colors",
          "hover:bg-slate-100 dark:hover:bg-slate-800",
          isOpen && "bg-slate-100 dark:bg-slate-800"
        )}
      >
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-semibold text-white text-sm">
            AD
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" />
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-medium">Admin User</p>
          <p className="text-xs text-muted-foreground">Super Admin</p>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute right-0 mt-2 w-64",
              "bg-white dark:bg-slate-900 rounded-2xl shadow-2xl",
              "border border-slate-200 dark:border-slate-800 overflow-hidden z-50"
            )}
          >
            {/* User info */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-semibold text-white">
                  AD
                </div>
                <div>
                  <p className="font-semibold">Admin User</p>
                  <p className="text-sm text-muted-foreground">admin@amasi.org</p>
                </div>
              </div>
            </div>

            {/* Menu items */}
            <div className="p-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <item.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              ))}

              {/* Theme toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Moon className="w-4 h-4 text-muted-foreground" />
                )}
                <span className="text-sm font-medium">
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </span>
              </button>
            </div>

            {/* Sign out */}
            <div className="p-2 border-t border-slate-200 dark:border-slate-800">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors">
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className={cn(
      "h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl",
      "border-b border-slate-200/50 dark:border-slate-800/50",
      "flex items-center justify-between px-4 lg:px-6 gap-4"
    )}>
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Breadcrumbs */}
        <Breadcrumbs />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <SearchBar />
        <NotificationsDropdown />
        <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-800 mx-2" />
        <UserDropdown />
      </div>
    </header>
  );
}
