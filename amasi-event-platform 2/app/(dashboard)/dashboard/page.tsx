"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Package,
  Award,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  FileCheck,
  MoreHorizontal,
  RefreshCw,
  Eye,
  ChevronRight,
  Mail,
  GraduationCap,
  Activity,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// Sample data for charts
const registrationData = [
  { month: "Jan", registrations: 45, events: 3 },
  { month: "Feb", registrations: 52, events: 2 },
  { month: "Mar", registrations: 78, events: 4 },
  { month: "Apr", registrations: 110, events: 3 },
  { month: "May", registrations: 95, events: 5 },
  { month: "Jun", registrations: 132, events: 4 },
  { month: "Jul", registrations: 156, events: 6 },
  { month: "Aug", registrations: 142, events: 5 },
  { month: "Sep", registrations: 168, events: 4 },
  { month: "Oct", registrations: 183, events: 7 },
  { month: "Nov", registrations: 195, events: 5 },
  { month: "Dec", registrations: 210, events: 6 },
];

const eventsByCategory = [
  { category: "FMAS", count: 45, color: "#14b8a6" },
  { category: "MMAS", count: 28, color: "#f59e0b" },
  { category: "DiPMAS", count: 15, color: "#8b5cf6" },
  { category: "Workshop", count: 32, color: "#3b82f6" },
  { category: "Conference", count: 8, color: "#ef4444" },
];

// Recent registrations data
const recentRegistrations = [
  {
    id: 1,
    name: "Dr. Shubham Kumar Roy",
    email: "shubham@example.com",
    event: "120 FMAS Kolkata",
    category: "Surgeon",
    registeredAt: "2 hours ago",
    status: "confirmed",
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    email: "priya@example.com",
    event: "121 FMAS Jaipur",
    category: "Gynaecology",
    registeredAt: "4 hours ago",
    status: "pending",
  },
  {
    id: 3,
    name: "Dr. Amit Patel",
    email: "amit@example.com",
    event: "120 FMAS Kolkata",
    category: "Surgeon",
    registeredAt: "6 hours ago",
    status: "confirmed",
  },
  {
    id: 4,
    name: "Dr. Neha Gupta",
    email: "neha@example.com",
    event: "45 MMAS Chennai",
    category: "Surgeon",
    registeredAt: "8 hours ago",
    status: "confirmed",
  },
  {
    id: 5,
    name: "Dr. Rahul Verma",
    email: "rahul@example.com",
    event: "121 FMAS Jaipur",
    category: "Surgeon",
    registeredAt: "12 hours ago",
    status: "pending",
  },
];

// Recent dispatch updates
const recentDispatch = [
  {
    id: 1,
    convocationNumber: "119AEC1001",
    name: "Dr. Surabhi Matta",
    status: "delivered",
    tracking: "DT123456789",
    updatedAt: "1 hour ago",
  },
  {
    id: 2,
    convocationNumber: "119AEC1002",
    name: "Dr. Arpan Singh",
    status: "in_transit",
    tracking: "DT123456790",
    updatedAt: "3 hours ago",
  },
  {
    id: 3,
    convocationNumber: "119AEC1003",
    name: "Dr. Amrit Suman",
    status: "dispatched",
    tracking: "DT123456791",
    updatedAt: "5 hours ago",
  },
  {
    id: 4,
    convocationNumber: "118AEC2045",
    name: "Dr. Kavita Singh",
    status: "delivered",
    tracking: "DT123456792",
    updatedAt: "1 day ago",
  },
  {
    id: 5,
    convocationNumber: "118AEC2046",
    name: "Dr. Ravi Kumar",
    status: "rto",
    tracking: "DT123456793",
    updatedAt: "2 days ago",
  },
];

// Stats Card Component
interface StatsCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

function StatsCard({ title, value, change, changeLabel, icon: Icon, iconColor, iconBg }: StatsCardProps) {
  const isPositive = change >= 0;

  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8">
        <div className={cn("w-full h-full rounded-full opacity-10", iconBg)} />
      </div>

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
                isPositive
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              )}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(change)}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{changeLabel}</span>
          </div>
        </div>
        <div className={cn("p-3 rounded-xl", iconBg)}>
          <Icon className={cn("w-6 h-6", iconColor)} />
        </div>
      </div>
    </motion.div>
  );
}

// Chart Card Component
function ChartCard({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          {subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  );
}

// Custom Tooltip for Charts
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700">
        <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: <span className="font-semibold">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

// Status Badge Component
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    confirmed: {
      label: "Confirmed",
      className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      icon: CheckCircle2,
    },
    pending: {
      label: "Pending",
      className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      icon: Clock,
    },
    delivered: {
      label: "Delivered",
      className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      icon: CheckCircle2,
    },
    in_transit: {
      label: "In Transit",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: Truck,
    },
    dispatched: {
      label: "Dispatched",
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      icon: Package,
    },
    rto: {
      label: "RTO",
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      icon: XCircle,
    },
  };

  const { label, className, icon: Icon } = config[status] || config.pending;

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", className)}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

// Main Dashboard Component
export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"registrations" | "dispatch">("registrations");

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      title: "Total Events",
      value: "54",
      change: 12,
      changeLabel: "vs last month",
      icon: Calendar,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-500",
    },
    {
      title: "Active Participants",
      value: "2,847",
      change: 8.5,
      changeLabel: "vs last month",
      icon: Users,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-500",
    },
    {
      title: "Pending Dispatch",
      value: "142",
      change: -5.2,
      changeLabel: "vs last week",
      icon: Package,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-500",
    },
    {
      title: "Certificates Issued",
      value: "1,456",
      change: 24,
      changeLabel: "vs last month",
      icon: Award,
      iconColor: "text-purple-600",
      iconBg: "bg-purple-500",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Welcome back! Here&apos;s what&apos;s happening with your events.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-teal-500 hover:from-primary/90 hover:to-teal-500/90">
            <Calendar className="w-4 h-4" />
            New Event
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Registrations Over Time */}
        <ChartCard
          title="Registrations Over Time"
          subtitle="Monthly registration trends for the current year"
          action={
            <select className="px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 border-0 rounded-lg focus:ring-2 focus:ring-primary">
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          }
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registrationData}>
                <defs>
                  <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="registrations"
                  name="Registrations"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRegistrations)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Events by Category */}
        <ChartCard
          title="Events by Category"
          subtitle="Distribution of events across programs"
          action={
            <Button variant="ghost" size="sm" className="text-slate-500">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          }
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventsByCategory} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis
                  dataKey="category"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                  width={80}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="count"
                  name="Events"
                  radius={[0, 8, 8, 0]}
                  fill="#14b8a6"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Legend */}
          <div className="mt-4 flex flex-wrap gap-4">
            {eventsByCategory.map((item) => (
              <div key={item.category} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {item.category}: <span className="font-semibold">{item.count}</span>
                </span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Recent Activity Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800 overflow-hidden"
      >
        {/* Tabs */}
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab("registrations")}
            className={cn(
              "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative",
              activeTab === "registrations"
                ? "text-primary"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Users className="w-4 h-4" />
            Recent Registrations
            {activeTab === "registrations" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("dispatch")}
            className={cn(
              "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative",
              activeTab === "dispatch"
                ? "text-primary"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Truck className="w-4 h-4" />
            Dispatch Updates
            <Badge variant="soft-warning" className="ml-2 text-xs">
              5 new
            </Badge>
            {activeTab === "dispatch" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </button>
          <div className="ml-auto px-4">
            <Link
              href={activeTab === "registrations" ? "/dashboard/participants" : "/dashboard/dispatch"}
              className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          {activeTab === "registrations" ? (
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Participant
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Registered
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentRegistrations.map((registration) => (
                  <tr
                    key={registration.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white font-semibold text-sm">
                          {registration.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {registration.name}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {registration.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {registration.event}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {registration.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={registration.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                        <Clock className="w-4 h-4" />
                        {registration.registeredAt}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Convocation #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Recipient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Tracking
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentDispatch.map((dispatch) => (
                  <tr
                    key={dispatch.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-primary">
                        {dispatch.convocationNumber}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900 dark:text-white">
                        {dispatch.name}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <code className="px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 rounded">
                          {dispatch.tracking}
                        </code>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Activity className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={dispatch.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                        <Clock className="w-4 h-4" />
                        {dispatch.updatedAt}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      {/* Quick Actions Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Upcoming Events</h3>
            <Link href="/dashboard/events" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {[
              { name: "121 FMAS Jaipur", date: "Dec 15-17", participants: 45 },
              { name: "46 MMAS Mumbai", date: "Dec 20-22", participants: 32 },
              { name: "AMASICON 2026", date: "Jan 10-12", participants: 892 },
            ].map((event, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-teal-500/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white truncate">{event.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{event.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.participants}</p>
                  <p className="text-xs text-slate-500">registered</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dispatch Summary */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Dispatch Summary</h3>
            <Link href="/dashboard/dispatch" className="text-sm text-primary hover:underline">
              Process
            </Link>
          </div>
          <div className="space-y-4">
            {[
              { label: "Ready for Dispatch", count: 42, color: "bg-amber-500", textColor: "text-amber-600" },
              { label: "In Transit", count: 28, color: "bg-blue-500", textColor: "text-blue-600" },
              { label: "Delivered", count: 156, color: "bg-emerald-500", textColor: "text-emerald-600" },
              { label: "RTO / Issues", count: 8, color: "bg-red-500", textColor: "text-red-600" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-full", item.color)} />
                <span className="flex-1 text-sm text-slate-600 dark:text-slate-400">{item.label}</span>
                <span className={cn("text-sm font-semibold", item.textColor)}>{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">Total Certificates</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">234</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-primary to-teal-500 rounded-2xl p-6 shadow-lg text-white"
        >
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { label: "Send Address Forms", icon: Mail, href: "/dashboard/forms" },
              { label: "Generate Certificates", icon: FileCheck, href: "/dashboard/certificates" },
              { label: "Process Dispatch", icon: Package, href: "/dashboard/dispatch" },
              { label: "View Analytics", icon: BarChart3, href: "/dashboard/analytics" },
            ].map((action, i) => (
              <Link
                key={i}
                href={action.href}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <action.icon className="w-5 h-5" />
                <span className="font-medium">{action.label}</span>
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
