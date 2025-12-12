"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Search,
  LayoutDashboard,
  BarChart3,
  Users,
  Ticket,
  Upload,
  UserPlus,
  UserCheck,
  UsersRound,
  ScanLine,
  Zap,
  ListChecks,
  CalendarCheck,
  Award,
  BadgeCheck,
  Download,
  Printer,
  Mail,
  MessageCircle,
  MessageSquare,
  Truck,
  Monitor,
  CreditCard,
  FileText,
  Puzzle,
  ClipboardList,
  Settings,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Circle,
  AlertCircle,
  Calendar,
  MapPin,
  Building,
  Clock,
  TrendingUp,
  Package,
  FileSpreadsheet,
  BadgePlus,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// Types
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

interface NavSection {
  title: string;
  items: NavItem[];
  defaultOpen?: boolean;
}

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  completed: boolean;
  href: string;
}

interface EventData {
  id: string;
  name: string;
  code: string;
  type: string;
  program: string;
  startDate: string;
  endDate: string;
  venue: string;
  location: string;
  status: "draft" | "active" | "completed";
  description: string;
  capacity: number;
  stats: {
    totalParticipants: number;
    attended: number;
    badgesGenerated: number;
    certificatesGenerated: number;
  };
}

// Sample event data
const sampleEvent: EventData = {
  id: "mmas-hpb-hyd",
  name: "MMAS HPB Hyderabad",
  code: "MMAS-HPB-2026",
  type: "Skill Course",
  program: "MMAS",
  startDate: "2026-01-30",
  endDate: "2026-02-01",
  venue: "KIMS HOSPITALS",
  location: "KONDAPUR, HYDERABAD",
  status: "active",
  description: "ONLINE LECTURES JAN 26-28 2026 PHYSICAL LECTURES JAN 30-1st FEB 2026 Physical Venue KIMS HOSPITALS, KONDAPUR, HYDERABAD.",
  capacity: 150,
  stats: {
    totalParticipants: 37,
    attended: 0,
    badgesGenerated: 0,
    certificatesGenerated: 0,
  },
};

// Checklist items
const checklistItems: ChecklistItem[] = [
  { id: "basic", label: "Basic Information", description: "Event details configured", completed: true, href: "settings" },
  { id: "participants", label: "Participants (37)", description: "37 participants imported", completed: true, href: "participants" },
  { id: "badge-template", label: "Badge Template", description: "Upload badge design", completed: false, href: "badges/template" },
  { id: "badges", label: "Badges (0/37)", description: "Generate badges", completed: false, href: "badges" },
  { id: "overlay", label: "Overlay Setup", description: "Configure overlay printing", completed: false, href: "badges/overlay" },
  { id: "kiosk", label: "Kiosk Stations", description: "Optional: Setup kiosk stations", completed: true, href: "kiosk" },
  { id: "printer", label: "Printer", description: "Optional: Connect printer", completed: false, href: "settings/printer" },
  { id: "certificates", label: "Certificates", description: "Optional: Add certificate", completed: false, href: "certificates" },
  { id: "status", label: "Event Status", description: "Ready to go live", completed: true, href: "settings" },
];

// Collapsible Nav Section
function NavSection({
  section,
  eventId,
  activeItem,
}: {
  section: NavSection;
  eventId: string;
  activeItem: string;
}) {
  const [isOpen, setIsOpen] = useState(section.defaultOpen ?? true);

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-slate-300"
      >
        {section.title}
        <ChevronDown
          className={cn("w-3 h-3 transition-transform", isOpen ? "" : "-rotate-90")}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {section.items.map((item) => {
              const isActive = activeItem === item.href;
              return (
                <Link
                  key={item.href}
                  href={`/events/${eventId}/${item.href}`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 mx-2 rounded-lg text-sm transition-all",
                    isActive
                      ? "bg-gradient-to-r from-primary/20 to-teal-500/20 text-white border-l-2 border-primary"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded">
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Stats Card
function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string;
  value: number | string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-500",
    green: "bg-emerald-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    teal: "bg-teal-500",
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>
        <div className={cn("p-3 rounded-xl", colorClasses[color])}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="mt-3 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", colorClasses[color])}
        />
      </div>
    </motion.div>
  );
}

// Quick Action Button
function QuickActionButton({
  icon: Icon,
  label,
  onClick,
  color,
}: {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    green: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    orange: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    purple: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    teal: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
  };

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-all hover:shadow-md group"
    >
      <div className={cn("p-2 rounded-lg", colorClasses[color])}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
        {label}
      </span>
    </button>
  );
}

// Checklist Item Component
function ChecklistItemRow({ item, eventId }: { item: ChecklistItem; eventId: string }) {
  return (
    <Link
      href={`/events/${eventId}/${item.href}`}
      className={cn(
        "flex items-start gap-3 p-3 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50",
        item.completed
          ? "bg-emerald-50/50 dark:bg-emerald-900/10"
          : "bg-slate-50 dark:bg-slate-800/30"
      )}
    >
      {item.completed ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
      ) : (
        <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className={cn(
          "font-medium text-sm",
          item.completed ? "text-emerald-700 dark:text-emerald-400" : "text-slate-700 dark:text-slate-300"
        )}>
          {item.label}
        </p>
        <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
      </div>
    </Link>
  );
}

// Main Component
export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.eventId as string;
  const [event] = useState<EventData>(sampleEvent);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [activeItem, setActiveItem] = useState("overview");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Navigation sections
  const navSections: NavSection[] = [
    {
      title: "Overview",
      defaultOpen: true,
      items: [
        { label: "Overview", href: "overview", icon: LayoutDashboard },
        { label: "Analytics", href: "analytics", icon: BarChart3 },
      ],
    },
    {
      title: "Participants",
      defaultOpen: true,
      items: [
        { label: "Participants", href: "participants", icon: Users, badge: event.stats.totalParticipants },
        { label: "Tickets", href: "tickets", icon: Ticket },
        { label: "Import CSV", href: "import", icon: Upload },
      ],
    },
    {
      title: "Faculty",
      defaultOpen: false,
      items: [
        { label: "Faculty Invitations", href: "faculty/invitations", icon: UserPlus },
        { label: "Faculty Import", href: "faculty/import", icon: Upload },
        { label: "Faculty Management", href: "faculty", icon: UsersRound },
      ],
    },
    {
      title: "Check-in & Attendance",
      defaultOpen: true,
      items: [
        { label: "Event Desk", href: "checkin", icon: ScanLine },
        { label: "Express Check-in", href: "checkin/express", icon: Zap },
        { label: "Check-in Lists", href: "checkin/lists", icon: ListChecks },
        { label: "Attendance", href: "attendance", icon: CalendarCheck },
      ],
    },
    {
      title: "Certificates & Badges",
      defaultOpen: true,
      items: [
        { label: "Badges", href: "badges", icon: BadgeCheck },
        { label: "Certificates", href: "certificates", icon: Award },
        { label: "Download Analytics", href: "downloads", icon: Download },
        { label: "Print Lists", href: "print-lists", icon: Printer },
      ],
    },
    {
      title: "Communication",
      defaultOpen: false,
      items: [
        { label: "Email", href: "email", icon: Mail },
        { label: "WhatsApp", href: "whatsapp", icon: MessageCircle },
        { label: "Feedback", href: "feedback", icon: MessageSquare },
      ],
    },
    {
      title: "Courier & Dispatch",
      defaultOpen: false,
      items: [
        { label: "Courier", href: "dispatch", icon: Truck },
      ],
    },
    {
      title: "Kiosk Stations",
      defaultOpen: false,
      items: [
        { label: "Kiosk: Badge Print", href: "kiosk/badges", icon: Monitor },
        { label: "Kiosk: Certificate Print", href: "kiosk/certificates", icon: CreditCard },
        { label: "Kiosk: Address Label", href: "kiosk/labels", icon: FileText },
      ],
    },
    {
      title: "Other",
      defaultOpen: false,
      items: [
        { label: "Add-ons", href: "addons", icon: Puzzle },
        { label: "Forms", href: "forms", icon: ClipboardList },
        { label: "Settings", href: "settings", icon: Settings },
      ],
    },
  ];

  // Calculate readiness percentage
  const completedItems = checklistItems.filter((item) => item.completed).length;
  const readinessPercent = Math.round((completedItems / checklistItems.length) * 100);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading event...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Event Sidebar */}
      <aside className="w-64 bg-slate-900 flex flex-col fixed inset-y-0 left-0 z-30">
        {/* Header */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
            <span className="px-2 py-0.5 bg-teal-500/20 text-teal-400 text-xs font-medium rounded">
              MANAGING EVENT
            </span>
          </div>
          <h2 className="font-bold text-white text-lg">{event.name}</h2>
          <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
            <Calendar className="w-3 h-3" />
            {new Date(event.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} - {new Date(event.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              placeholder="Search menu..."
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 h-9"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-2 scrollbar-hide">
          {navSections.map((section) => (
            <NavSection
              key={section.title}
              section={section}
              eventId={eventId}
              activeItem={activeItem}
            />
          ))}
        </nav>

        {/* Back to Events */}
        <div className="p-3 border-t border-slate-800">
          <Link
            href="/events"
            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        {/* Top Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">{event.name}</h1>
                <p className="text-sm text-slate-500">
                  {new Date(event.startDate).toLocaleDateString("en-US", { month: "long", day: "numeric" })} - {new Date(event.endDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Event Settings
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Page Title */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Event Overview</h2>
              <p className="text-slate-500 mt-1">Monitor key metrics and manage event operations</p>
            </div>

            {/* Event Readiness */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Event Readiness</h3>
                <span className="text-2xl font-bold text-primary">{readinessPercent}%</span>
              </div>

              {/* Progress Bar */}
              <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${readinessPercent}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary to-teal-500 rounded-full"
                />
              </div>
              <p className="text-sm text-slate-500 mb-4">{completedItems} of {checklistItems.length} items complete</p>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {checklistItems.map((item) => (
                  <ChecklistItemRow key={item.id} item={item} eventId={eventId} />
                ))}
              </div>

              {/* Quick Action Links */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-sm font-medium text-slate-500">Quick Actions</span>
                <Link href={`/events/${eventId}/badges/template`} className="text-sm text-primary hover:underline">
                  Fix: Badge Template
                </Link>
                <Link href={`/events/${eventId}/badges`} className="text-sm text-primary hover:underline">
                  Fix: Badges (0/37)
                </Link>
                <Link href={`/events/${eventId}/badges/overlay`} className="text-sm text-primary hover:underline">
                  Fix: Overlay Setup
                </Link>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <StatsCard
                title="Total Participants"
                value={event.stats.totalParticipants}
                subtitle="Registered for event"
                icon={Users}
                color="blue"
              />
              <StatsCard
                title="Attended"
                value={event.stats.attended}
                subtitle="0% Checked in"
                icon={UserCheck}
                color="green"
              />
              <StatsCard
                title="Badges Generated"
                value={event.stats.badgesGenerated}
                subtitle="0% Of total"
                icon={BadgeCheck}
                color="orange"
              />
              <StatsCard
                title="Certificates Generated"
                value={event.stats.certificatesGenerated}
                subtitle="0% Of attended"
                icon={Award}
                color="pink"
              />
              <StatsCard
                title="Event Status"
                value="ACTIVE"
                subtitle="Current status"
                icon={TrendingUp}
                color="teal"
              />
              <StatsCard
                title="Capacity"
                value={event.capacity}
                subtitle="Maximum delegates"
                icon={UsersRound}
                color="purple"
              />
            </div>

            {/* Quick Actions */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-primary/5 to-teal-500/5 rounded-2xl p-6 border border-primary/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Quick Actions</h3>
                  <p className="text-sm text-slate-500">Common tasks for event management</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <QuickActionButton icon={FileSpreadsheet} label="Import CSV" color="blue" />
                <QuickActionButton icon={BadgePlus} label="Generate Badges" color="orange" />
                <QuickActionButton icon={CalendarCheck} label="Mark Attendance" color="green" />
                <QuickActionButton icon={Award} label="Generate Certificates" color="purple" />
              </div>
            </motion.div>

            {/* Event Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Description */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Event Description</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {event.description}
                </p>
              </motion.div>

              {/* Venue */}
              <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <Building className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Venue Information</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Venue</p>
                      <p className="font-medium text-slate-900 dark:text-white">{event.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Location</p>
                      <p className="font-medium text-slate-900 dark:text-white">{event.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
