"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Download,
  Ticket,
  Clock,
  CheckCircle2,
  XCircle,
  QrCode,
  ChevronDown,
  FileText,
  ExternalLink,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Sample events data
const eventsData = [
  {
    id: "1",
    name: "AMASICON 2026",
    type: "Conference",
    date: "2026-02-15",
    endDate: "2026-02-17",
    venue: "Science City Auditorium",
    city: "Kolkata",
    status: "upcoming",
    registrationNumber: "AMASICON26-1001",
    ticketType: "Full Access",
    registrationDate: "2025-11-20",
    amount: 15000,
    paymentStatus: "paid",
    attended: null,
    hasReceipt: true,
    hasBadge: true,
  },
  {
    id: "2",
    name: "119 FMAS Skill Course",
    type: "Skill Course",
    date: "2025-10-20",
    endDate: "2025-10-22",
    venue: "PGI",
    city: "Chandigarh",
    status: "completed",
    registrationNumber: "119A1001",
    ticketType: "Surgeon",
    registrationDate: "2025-09-15",
    amount: 35000,
    paymentStatus: "paid",
    attended: true,
    hasReceipt: true,
    hasBadge: true,
  },
  {
    id: "3",
    name: "AMASICON 2024",
    type: "Conference",
    date: "2024-03-10",
    endDate: "2024-03-12",
    venue: "Birla Auditorium",
    city: "Jaipur",
    status: "completed",
    registrationNumber: "AMASICON24-0842",
    ticketType: "Full Access",
    registrationDate: "2024-01-25",
    amount: 12000,
    paymentStatus: "paid",
    attended: true,
    hasReceipt: true,
    hasBadge: false,
  },
  {
    id: "4",
    name: "Advanced Lap Skills Workshop",
    type: "Workshop",
    date: "2024-01-18",
    endDate: "2024-01-20",
    venue: "Wockhardt Hospital",
    city: "Mumbai",
    status: "completed",
    registrationNumber: "WS2024-042",
    ticketType: "Surgeon",
    registrationDate: "2023-12-10",
    amount: 25000,
    paymentStatus: "paid",
    attended: true,
    hasReceipt: true,
    hasBadge: false,
  },
];

// Event Card Component
function EventCard({ event }: { event: (typeof eventsData)[0] }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isUpcoming = event.status === "upcoming";

  const statusConfig = {
    upcoming: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400", label: "Upcoming" },
    completed: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-400", label: "Completed" },
  };

  const attendanceConfig = {
    true: { icon: CheckCircle2, bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", label: "Attended" },
    false: { icon: XCircle, bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400", label: "Not Attended" },
    null: { icon: Clock, bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400", label: "Upcoming" },
  };

  const typeColors: Record<string, string> = {
    Conference: "from-primary to-teal-500",
    "Skill Course": "from-purple-500 to-pink-500",
    Workshop: "from-orange-500 to-red-500",
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
    >
      {/* Event Header */}
      <div className={cn("h-2 bg-gradient-to-r", typeColors[event.type] || typeColors.Conference)} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4 flex-1">
            {/* Date Badge */}
            <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {new Date(event.date).getDate()}
              </span>
              <span className="text-xs text-slate-500 uppercase">
                {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
              </span>
            </div>

            {/* Event Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full">
                  {event.type}
                </span>
                <span className={cn("px-2 py-0.5 text-xs rounded-full", statusConfig[event.status as keyof typeof statusConfig].bg, statusConfig[event.status as keyof typeof statusConfig].text)}>
                  {statusConfig[event.status as keyof typeof statusConfig].label}
                </span>
                {event.attended !== null && (
                  <span className={cn("px-2 py-0.5 text-xs rounded-full flex items-center gap-1", attendanceConfig[String(event.attended) as keyof typeof attendanceConfig].bg, attendanceConfig[String(event.attended) as keyof typeof attendanceConfig].text)}>
                    {(() => {
                      const Icon = attendanceConfig[String(event.attended) as keyof typeof attendanceConfig].icon;
                      return <Icon className="w-3 h-3" />;
                    })()}
                    {attendanceConfig[String(event.attended) as keyof typeof attendanceConfig].label}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{event.name}</h3>
              <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {event.city}
                </span>
                <span className="flex items-center gap-1">
                  <Ticket className="w-3 h-3" />
                  {event.ticketType}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {isUpcoming && event.hasBadge && (
              <Link href="/member/badge">
                <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-teal-500">
                  <QrCode className="w-4 h-4" />
                  Badge
                </Button>
              </Link>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", isExpanded && "rotate-180")} />
            </button>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Registration #</p>
                <p className="font-medium text-slate-900 dark:text-white font-mono">{event.registrationNumber}</p>
              </div>
              <div>
                <p className="text-slate-500">Registration Date</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {new Date(event.registrationDate).toLocaleDateString("en-IN")}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Amount Paid</p>
                <p className="font-medium text-slate-900 dark:text-white">₹{event.amount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-500">Venue</p>
                <p className="font-medium text-slate-900 dark:text-white">{event.venue}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              {event.hasReceipt && (
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Receipt
                </Button>
              )}
              {event.hasBadge && (
                <Button variant="outline" size="sm" className="gap-2">
                  <FileText className="w-4 h-4" />
                  View Ticket
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function MemberEventsPage() {
  const [filter, setFilter] = useState("all");

  const filteredEvents = eventsData.filter((event) => {
    if (filter === "all") return true;
    return event.status === filter;
  });

  const stats = {
    total: eventsData.length,
    upcoming: eventsData.filter((e) => e.status === "upcoming").length,
    completed: eventsData.filter((e) => e.status === "completed").length,
    attended: eventsData.filter((e) => e.attended === true).length,
  };

  return (
    <div className="pb-20 lg:pb-6">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Events</h1>
          <p className="text-sm text-slate-500">View your event registrations and download receipts</p>
        </div>
      </header>

      <div className="px-4 lg:px-6 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-6"
        >
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
              <p className="text-xs text-slate-500">Total Events</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <p className="text-2xl font-bold text-blue-500">{stats.upcoming}</p>
              <p className="text-xs text-slate-500">Upcoming</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <p className="text-2xl font-bold text-slate-600">{stats.completed}</p>
              <p className="text-xs text-slate-500">Completed</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <p className="text-2xl font-bold text-emerald-500">{stats.attended}</p>
              <p className="text-xs text-slate-500">Attended</p>
            </motion.div>
          </div>

          {/* Filter */}
          <motion.div variants={itemVariants} className="flex gap-2 overflow-x-auto pb-2">
            {[
              { key: "all", label: "All Events" },
              { key: "upcoming", label: "Upcoming" },
              { key: "completed", label: "Completed" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  filter === item.key
                    ? "bg-primary text-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary"
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>

          {/* Events List */}
          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {/* Empty State */}
          {filteredEvents.length === 0 && (
            <motion.div
              variants={itemVariants}
              className="text-center py-12"
            >
              <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No events found</h3>
              <p className="text-sm text-slate-500 mt-1">
                {filter === "upcoming" 
                  ? "You don't have any upcoming event registrations."
                  : "No events match your current filter."}
              </p>
            </motion.div>
          )}

          {/* Download All Receipts */}
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full h-14 gap-3 rounded-xl border-dashed border-2"
            >
              <Download className="w-5 h-5" />
              Download All Receipts (PDF)
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
