"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Calendar,
  MapPin,
  Users,
  Clock,
  ChevronRight,
  MoreVertical,
  Eye,
  Edit,
  Copy,
  Trash2,
  GraduationCap,
  Award,
  Building,
  Filter,
  Grid3X3,
  List,
  CheckCircle2,
  AlertCircle,
  PlayCircle,
  Archive,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Types
interface Event {
  id: string;
  eventCode: string;
  name: string;
  type: "skill_course" | "conference" | "convocation" | "workshop" | "ec_meeting";
  program: "FMAS" | "MMAS" | "DiPMAS" | "General";
  venue: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  status: "draft" | "published" | "ongoing" | "completed" | "archived";
  participantCount: number;
  checkedInCount: number;
  capacity: number;
  registrationOpen: boolean;
}

// Sample data
const sampleEvents: Event[] = [
  {
    id: "e1",
    eventCode: "120A",
    name: "120 FMAS Skill Course Kolkata",
    type: "skill_course",
    program: "FMAS",
    venue: "AMRI Hospital",
    city: "Kolkata",
    state: "West Bengal",
    startDate: "2024-11-15",
    endDate: "2024-11-17",
    status: "completed",
    participantCount: 183,
    checkedInCount: 178,
    capacity: 200,
    registrationOpen: false,
  },
  {
    id: "e2",
    eventCode: "119A",
    name: "119 FMAS Skill Course Chandigarh",
    type: "skill_course",
    program: "FMAS",
    venue: "Fortis Hospital",
    city: "Chandigarh",
    state: "Punjab",
    startDate: "2024-10-20",
    endDate: "2024-10-22",
    status: "completed",
    participantCount: 156,
    checkedInCount: 156,
    capacity: 160,
    registrationOpen: false,
  },
  {
    id: "e3",
    eventCode: "AMASICON2026",
    name: "AMASICON 2026 Kolkata",
    type: "conference",
    program: "General",
    venue: "Biswa Bangla Convention Centre",
    city: "Kolkata",
    state: "West Bengal",
    startDate: "2026-02-14",
    endDate: "2026-02-16",
    status: "published",
    participantCount: 847,
    checkedInCount: 0,
    capacity: 2000,
    registrationOpen: true,
  },
  {
    id: "e4",
    eventCode: "121A",
    name: "121 FMAS Skill Course Mumbai",
    type: "skill_course",
    program: "FMAS",
    venue: "Lilavati Hospital",
    city: "Mumbai",
    state: "Maharashtra",
    startDate: "2025-01-15",
    endDate: "2025-01-17",
    status: "published",
    participantCount: 89,
    checkedInCount: 0,
    capacity: 150,
    registrationOpen: true,
  },
  {
    id: "e5",
    eventCode: "45M",
    name: "45 MMAS Skill Course Delhi",
    type: "skill_course",
    program: "MMAS",
    venue: "Max Hospital",
    city: "New Delhi",
    state: "Delhi",
    startDate: "2025-02-10",
    endDate: "2025-02-12",
    status: "draft",
    participantCount: 0,
    checkedInCount: 0,
    capacity: 100,
    registrationOpen: false,
  },
  {
    id: "e6",
    eventCode: "EC-DEC24",
    name: "EC Meeting December 2024",
    type: "ec_meeting",
    program: "General",
    venue: "AMASI Office",
    city: "New Delhi",
    state: "Delhi",
    startDate: "2024-12-20",
    endDate: "2024-12-20",
    status: "published",
    participantCount: 25,
    checkedInCount: 0,
    capacity: 30,
    registrationOpen: false,
  },
];

// Stats Card
function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  bgColor,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-800"
    >
      <div className="flex items-center gap-4">
        <div className={cn("p-3 rounded-xl", bgColor)}>
          <Icon className={cn("w-6 h-6", color)} />
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Status Badge
function StatusBadge({ status }: { status: Event["status"] }) {
  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    draft: {
      label: "Draft",
      className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
      icon: AlertCircle,
    },
    published: {
      label: "Published",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: CheckCircle2,
    },
    ongoing: {
      label: "Ongoing",
      className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      icon: PlayCircle,
    },
    completed: {
      label: "Completed",
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      icon: CheckCircle2,
    },
    archived: {
      label: "Archived",
      className: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500",
      icon: Archive,
    },
  };

  const { label, className, icon: Icon } = config[status];

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", className)}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

// Event Type Badge
function TypeBadge({ type }: { type: Event["type"] }) {
  const config: Record<string, { label: string; color: string }> = {
    skill_course: { label: "Skill Course", color: "text-primary" },
    conference: { label: "Conference", color: "text-purple-600" },
    convocation: { label: "Convocation", color: "text-amber-600" },
    workshop: { label: "Workshop", color: "text-blue-600" },
    ec_meeting: { label: "EC Meeting", color: "text-slate-600" },
  };

  const { label, color } = config[type];

  return <span className={cn("text-xs font-medium", color)}>{label}</span>;
}

// Event Card Component
function EventCard({ event }: { event: Event }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressPercent = Math.round((event.participantCount / event.capacity) * 100);

  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const startMonth = startDate.toLocaleDateString("en-US", { month: "short" });
    const endMonth = endDate.toLocaleDateString("en-US", { month: "short" });
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();
    const year = startDate.getFullYear();

    if (startMonth === endMonth && startDay === endDay) {
      return `${startMonth} ${startDay}, ${year}`;
    }
    if (startMonth === endMonth) {
      return `${startMonth} ${startDay}-${endDay}, ${year}`;
    }
    return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
  };

  return (
    <motion.div
      variants={itemVariants}
      className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-lg hover:border-slate-200 transition-all duration-300"
    >
      {/* Header */}
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white flex-shrink-0">
              {event.type === "skill_course" && <GraduationCap className="w-6 h-6" />}
              {event.type === "conference" && <Users className="w-6 h-6" />}
              {event.type === "convocation" && <Award className="w-6 h-6" />}
              {event.type === "workshop" && <Building className="w-6 h-6" />}
              {event.type === "ec_meeting" && <Calendar className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <TypeBadge type={event.type} />
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-mono text-slate-500">{event.eventCode}</span>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mt-1 line-clamp-1">
                {event.name}
              </h3>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="w-4 h-4 text-slate-400" />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-20 py-1"
                  >
                    <button className="w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                      <Eye className="w-4 h-4" /> View
                    </button>
                    <button className="w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                      <Edit className="w-4 h-4" /> Edit
                    </button>
                    <button className="w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                      <Copy className="w-4 h-4" /> Duplicate
                    </button>
                    <div className="border-t border-slate-100 dark:border-slate-700 my-1" />
                    <button className="w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 text-red-600">
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Meta Info */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDateRange(event.startDate, event.endDate)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {event.city}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-5">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-slate-500">Registration Progress</span>
          <span className="font-medium text-slate-900 dark:text-white">
            {event.participantCount}/{event.capacity}
          </span>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
              "h-full rounded-full",
              progressPercent >= 90
                ? "bg-red-500"
                : progressPercent >= 70
                ? "bg-amber-500"
                : "bg-gradient-to-r from-primary to-teal-500"
            )}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 pt-4 flex items-center justify-between">
        <StatusBadge status={event.status} />

        <Link
          href={`/events/${event.id}`}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}

// Filter Dropdown
function FilterDropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 text-sm rounded-lg border transition-colors",
          value
            ? "border-primary bg-primary/5 text-primary"
            : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300"
        )}
      >
        {label}
        {value && `: ${options.find((o) => o.value === value)?.label}`}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 mt-1 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-20 py-1"
            >
              <button
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700",
                  !value && "bg-slate-50 dark:bg-slate-700"
                )}
              >
                All
              </button>
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700",
                    value === option.value && "bg-primary/5 text-primary"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Main Component
export default function EventsPage() {
  const [events] = useState<Event[]>(sampleEvents);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [programFilter, setProgramFilter] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Stats
  const stats = useMemo(() => {
    return {
      total: events.length,
      upcoming: events.filter((e) => ["published", "draft"].includes(e.status)).length,
      ongoing: events.filter((e) => e.status === "ongoing").length,
      completed: events.filter((e) => e.status === "completed").length,
    };
  }, [events]);

  // Filtered events
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !event.name.toLowerCase().includes(query) &&
          !event.eventCode.toLowerCase().includes(query) &&
          !event.city.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      if (typeFilter && event.type !== typeFilter) return false;
      if (statusFilter && event.status !== statusFilter) return false;
      if (programFilter && event.program !== programFilter) return false;
      return true;
    });
  }, [events, searchQuery, typeFilter, statusFilter, programFilter]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Events</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage skill courses, conferences, and all AMASI events
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-primary to-teal-500">
          <Plus className="w-4 h-4" />
          Create Event
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Events"
          value={stats.total}
          icon={Calendar}
          color="text-blue-600"
          bgColor="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatsCard
          title="Upcoming"
          value={stats.upcoming}
          icon={Clock}
          color="text-amber-600"
          bgColor="bg-amber-100 dark:bg-amber-900/30"
        />
        <StatsCard
          title="Ongoing"
          value={stats.ongoing}
          icon={PlayCircle}
          color="text-emerald-600"
          bgColor="bg-emerald-100 dark:bg-emerald-900/30"
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle2}
          color="text-purple-600"
          bgColor="bg-purple-100 dark:bg-purple-900/30"
        />
      </div>

      {/* Filters Bar */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <FilterDropdown
              label="Type"
              options={[
                { value: "skill_course", label: "Skill Course" },
                { value: "conference", label: "Conference" },
                { value: "workshop", label: "Workshop" },
                { value: "ec_meeting", label: "EC Meeting" },
              ]}
              value={typeFilter}
              onChange={setTypeFilter}
            />
            <FilterDropdown
              label="Program"
              options={[
                { value: "FMAS", label: "FMAS" },
                { value: "MMAS", label: "MMAS" },
                { value: "DiPMAS", label: "DiPMAS" },
                { value: "General", label: "General" },
              ]}
              value={programFilter}
              onChange={setProgramFilter}
            />
            <FilterDropdown
              label="Status"
              options={[
                { value: "draft", label: "Draft" },
                { value: "published", label: "Published" },
                { value: "ongoing", label: "Ongoing" },
                { value: "completed", label: "Completed" },
              ]}
              value={statusFilter}
              onChange={setStatusFilter}
            />

            {/* View Toggle */}
            <div className="flex items-center gap-1 ml-auto">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  viewMode === "grid"
                    ? "bg-primary text-white"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                )}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Events Grid */}
      <div
        className={cn(
          "grid gap-6",
          viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
        )}
      >
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* Empty State */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 mx-auto text-slate-300" />
          <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">No events found</h3>
          <p className="mt-2 text-sm text-slate-500">
            {searchQuery || typeFilter || statusFilter || programFilter
              ? "Try adjusting your filters"
              : "Create your first event to get started"}
          </p>
          <Button className="mt-4 gap-2">
            <Plus className="w-4 h-4" />
            Create Event
          </Button>
        </div>
      )}
    </motion.div>
  );
}
