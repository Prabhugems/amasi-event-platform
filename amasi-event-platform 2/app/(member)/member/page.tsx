"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  QrCode,
  Award,
  Truck,
  MapPin,
  Clock,
  ChevronRight,
  Package,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Download,
  ExternalLink,
  Bell,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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

// Sample member data
const memberData = {
  name: "Dr. Surabhi Matta",
  amasiNumber: "16131",
  email: "drsurabhimatta@gmail.com",
  phone: "8120572275",
};

// Upcoming events
const upcomingEvents = [
  {
    id: "1",
    name: "AMASICON 2026",
    type: "Conference",
    date: "2026-02-15",
    endDate: "2026-02-17",
    venue: "Science City Auditorium",
    city: "Kolkata",
    registrationStatus: "registered",
    ticketType: "Full Access",
    badgeReady: true,
  },
  {
    id: "2",
    name: "121 FMAS Skill Course",
    type: "Skill Course",
    date: "2026-03-10",
    endDate: "2026-03-12",
    venue: "KIMS Hospital",
    city: "Hyderabad",
    registrationStatus: "not_registered",
    ticketType: null,
    badgeReady: false,
  },
];

// Convocation status
const convocationData = {
  convocationNumber: "119AEC1001",
  course: "119 FMAS Chandigarh",
  status: "dispatched",
  trackingNumber: "DT123456789",
  courier: "DTDC",
  dispatchDate: "2025-12-10",
  estimatedDelivery: "2025-12-15",
  addressSubmitted: true,
  attendingConvocation: false,
};

// Recent certificates
const certificates = [
  {
    id: "1",
    name: "FMAS Certificate",
    course: "119 FMAS Chandigarh",
    issueDate: "2025-12-01",
    status: "ready",
  },
];

// Quick action card
function QuickActionCard({
  icon: Icon,
  title,
  description,
  href,
  color,
  badge,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  color: string;
  badge?: string;
}) {
  const colorClasses: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    blue: "bg-blue-500/10 text-blue-500",
    purple: "bg-purple-500/10 text-purple-500",
    orange: "bg-orange-500/10 text-orange-500",
    green: "bg-emerald-500/10 text-emerald-500",
  };

  return (
    <Link href={href}>
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer group relative"
      >
        {badge && (
          <span className="absolute top-3 right-3 px-2 py-0.5 bg-red-500 text-white text-xs font-medium rounded-full">
            {badge}
          </span>
        )}
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{title}</h3>
        <p className="text-sm text-slate-500">{description}</p>
        <div className="mt-4 flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
          <span>Open</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </motion.div>
    </Link>
  );
}

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const configs: Record<string, { bg: string; text: string; label: string }> = {
    registered: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", label: "Registered" },
    not_registered: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-400", label: "Not Registered" },
    dispatched: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400", label: "Dispatched" },
    delivered: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", label: "Delivered" },
    pending: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400", label: "Pending" },
    ready: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", label: "Ready" },
  };

  const config = configs[status] || configs.pending;

  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", config.bg, config.text)}>
      {config.label}
    </span>
  );
}

export default function MemberDashboard() {
  return (
    <div className="pb-20 lg:pb-6">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-teal-500 px-6 py-8 lg:rounded-b-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/80 text-sm">Welcome back,</p>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mt-1">{memberData.name}</h1>
              <p className="text-primary-foreground/80 text-sm mt-1">AMASI #{memberData.amasiNumber}</p>
            </div>
            <button className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-colors relative">
              <Bell className="w-6 h-6 text-white" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </motion.div>
      </header>

      <div className="px-4 lg:px-6 -mt-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto space-y-6"
        >
          {/* Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard
              icon={QrCode}
              title="Show Badge"
              description="Display QR for check-in"
              href="/member/badge"
              color="primary"
              badge="Ready"
            />
            <QuickActionCard
              icon={Award}
              title="Certificates"
              description="Download certificates"
              href="/member/certificates"
              color="purple"
              badge="1"
            />
            <QuickActionCard
              icon={Truck}
              title="Track Dispatch"
              description="Certificate delivery status"
              href="/member/dispatch"
              color="blue"
            />
            <QuickActionCard
              icon={Calendar}
              title="My Events"
              description="View registrations"
              href="/member/events"
              color="orange"
            />
          </div>

          {/* Convocation Status Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Package className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900 dark:text-white">Certificate Dispatch</h2>
                    <p className="text-sm text-slate-500">{convocationData.convocationNumber}</p>
                  </div>
                </div>
                <StatusBadge status={convocationData.status} />
              </div>
            </div>

            <div className="p-5">
              {/* Progress Timeline */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-slate-500 mt-2">Address</span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-emerald-500 rounded" />
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-slate-500 mt-2">Generated</span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-emerald-500 rounded" />
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center animate-pulse">
                    <Truck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-blue-500 font-medium mt-2">In Transit</span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-slate-200 dark:bg-slate-700 rounded" />
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-slate-400" />
                  </div>
                  <span className="text-xs text-slate-500 mt-2">Delivered</span>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Tracking Number</p>
                  <a
                    href={`https://www.dtdc.in/tracking.asp?strCnno=${convocationData.trackingNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    {convocationData.trackingNumber}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div>
                  <p className="text-slate-500">Courier</p>
                  <p className="font-medium text-slate-900 dark:text-white">{convocationData.courier}</p>
                </div>
                <div>
                  <p className="text-slate-500">Dispatched On</p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {new Date(convocationData.dispatchDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Expected Delivery</p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {new Date(convocationData.estimatedDelivery).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming Events</h2>
              <Link href="/member/events" className="text-sm text-primary hover:underline flex items-center gap-1">
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-teal-500/10 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary">
                          {new Date(event.date).getDate()}
                        </span>
                        <span className="text-xs text-primary uppercase">
                          {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full">
                            {event.type}
                          </span>
                          <StatusBadge status={event.registrationStatus} />
                        </div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{event.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {event.venue}, {event.city}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {event.registrationStatus === "registered" ? (
                        event.badgeReady ? (
                          <Link href="/member/badge">
                            <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-teal-500">
                              <QrCode className="w-4 h-4" />
                              Show Badge
                            </Button>
                          </Link>
                        ) : (
                          <span className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">
                            Badge Pending
                          </span>
                        )
                      ) : (
                        <Button size="sm" variant="outline" className="gap-2">
                          Register
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Certificates */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Certificates</h2>
              <Link href="/member/certificates" className="text-sm text-primary hover:underline flex items-center gap-1">
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {certificates.map((cert) => (
                <motion.div
                  key={cert.id}
                  variants={itemVariants}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <Award className="w-6 h-6 text-purple-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">{cert.name}</h3>
                      <p className="text-sm text-slate-500">{cert.course}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={cert.status} />
                    <Button size="sm" variant="outline" className="gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Help Card */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-primary/5 to-teal-500/5 rounded-2xl p-5 border border-primary/10"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-white">Need Help?</h3>
                <p className="text-sm text-slate-500 mt-1">
                  For any queries regarding your membership, certificates, or events, please contact our support team.
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <a href="mailto:support@amasi.org" className="text-sm text-primary hover:underline">
                    support@amasi.org
                  </a>
                  <a href="tel:+911234567890" className="text-sm text-primary hover:underline">
                    +91 12345 67890
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
