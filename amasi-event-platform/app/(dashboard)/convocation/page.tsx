"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CheckCircle2,
  XCircle,
  Clock,
  Mail,
  Eye,
  Edit,
  Send,
  Package,
  MapPin,
  Truck,
  Users,
  Calendar,
  ChevronDown,
  X,
  Check,
  AlertCircle,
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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Types
interface ConvocationRecord {
  id: string;
  convocationNumber: string;
  name: string;
  email: string;
  phone: string;
  amasiNumber: string;
  category: string;
  skillCourse: string;
  addressSubmitted: boolean;
  attending: boolean | null;
  dispatchStatus: "pending" | "ready" | "dispatched" | "delivered" | "rto" | null;
  trackingNumber: string | null;
  city: string;
  state: string;
  updatedAt: string;
}

// Sample data
const sampleData: ConvocationRecord[] = [
  {
    id: "rec1",
    convocationNumber: "119AEC1001",
    name: "Dr. Surabhi Matta",
    email: "drsurabhimatta@gmail.com",
    phone: "8120572275",
    amasiNumber: "16131",
    category: "Surgeon",
    skillCourse: "119 FMAS Chandigarh",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "ready",
    trackingNumber: null,
    city: "Amritsar",
    state: "Punjab",
    updatedAt: "2024-12-10T10:30:00Z",
  },
  {
    id: "rec2",
    convocationNumber: "119AEC1002",
    name: "Dr. Arpan Singh Josan",
    email: "arpan.josan@gmail.com",
    phone: "9876543210",
    amasiNumber: "16132",
    category: "Surgeon",
    skillCourse: "119 FMAS Chandigarh",
    addressSubmitted: true,
    attending: true,
    dispatchStatus: null,
    trackingNumber: null,
    city: "Ludhiana",
    state: "Punjab",
    updatedAt: "2024-12-09T14:20:00Z",
  },
  {
    id: "rec3",
    convocationNumber: "119AEC1003",
    name: "Dr. Amrit Suman",
    email: "amrit.suman@gmail.com",
    phone: "9988776655",
    amasiNumber: "16133",
    category: "Gynaecology",
    skillCourse: "119 FMAS Chandigarh",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "dispatched",
    trackingNumber: "DT123456789",
    city: "Jalandhar",
    state: "Punjab",
    updatedAt: "2024-12-08T09:15:00Z",
  },
  {
    id: "rec4",
    convocationNumber: "118AEC2001",
    name: "Dr. Kavita Singh",
    email: "kavita.singh@gmail.com",
    phone: "9123456789",
    amasiNumber: "15987",
    category: "Surgeon",
    skillCourse: "118 FMAS Delhi",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "delivered",
    trackingNumber: "DT987654321",
    city: "New Delhi",
    state: "Delhi",
    updatedAt: "2024-12-05T16:45:00Z",
  },
  {
    id: "rec5",
    convocationNumber: "118AEC2002",
    name: "Dr. Ravi Kumar",
    email: "ravi.kumar@gmail.com",
    phone: "9876123456",
    amasiNumber: "15988",
    category: "Surgeon",
    skillCourse: "118 FMAS Delhi",
    addressSubmitted: false,
    attending: null,
    dispatchStatus: null,
    trackingNumber: null,
    city: "",
    state: "",
    updatedAt: "2024-12-01T11:30:00Z",
  },
  {
    id: "rec6",
    convocationNumber: "120AEC1001",
    name: "Dr. Shubham Kumar Roy",
    email: "shubham.roy@gmail.com",
    phone: "9883808731",
    amasiNumber: "16701",
    category: "Surgeon",
    skillCourse: "120 FMAS Kolkata",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "ready",
    trackingNumber: null,
    city: "Kolkata",
    state: "West Bengal",
    updatedAt: "2024-12-11T08:00:00Z",
  },
  {
    id: "rec7",
    convocationNumber: "120AEC1002",
    name: "Dr. Priya Banerjee",
    email: "priya.banerjee@gmail.com",
    phone: "9432109876",
    amasiNumber: "16702",
    category: "Gynaecology",
    skillCourse: "120 FMAS Kolkata",
    addressSubmitted: true,
    attending: true,
    dispatchStatus: null,
    trackingNumber: null,
    city: "Howrah",
    state: "West Bengal",
    updatedAt: "2024-12-10T15:20:00Z",
  },
  {
    id: "rec8",
    convocationNumber: "117AEC3001",
    name: "Dr. Neha Gupta",
    email: "neha.gupta@gmail.com",
    phone: "9898989898",
    amasiNumber: "15456",
    category: "Surgeon",
    skillCourse: "117 FMAS Mumbai",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "rto",
    trackingNumber: "DT456789123",
    city: "Mumbai",
    state: "Maharashtra",
    updatedAt: "2024-11-28T12:00:00Z",
  },
  {
    id: "rec9",
    convocationNumber: "119AEC1004",
    name: "Dr. Manpreet Kaur",
    email: "manpreet.kaur@gmail.com",
    phone: "9876501234",
    amasiNumber: "16134",
    category: "Gynaecology",
    skillCourse: "119 FMAS Chandigarh",
    addressSubmitted: false,
    attending: null,
    dispatchStatus: null,
    trackingNumber: null,
    city: "",
    state: "",
    updatedAt: "2024-12-02T10:00:00Z",
  },
  {
    id: "rec10",
    convocationNumber: "120AEC1003",
    name: "Dr. Arun Sharma",
    email: "arun.sharma@gmail.com",
    phone: "9876509876",
    amasiNumber: "16703",
    category: "Surgeon",
    skillCourse: "120 FMAS Kolkata",
    addressSubmitted: true,
    attending: false,
    dispatchStatus: "dispatched",
    trackingNumber: "DT789123456",
    city: "Siliguri",
    state: "West Bengal",
    updatedAt: "2024-12-09T09:30:00Z",
  },
];

// Stats Card Component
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
      className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-2.5 rounded-lg", bgColor)}>
          <Icon className={cn("w-5 h-5", color)} />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Status Badge Component
function StatusBadge({ status }: { status: string | null }) {
  if (!status) return <span className="text-slate-400 text-sm">—</span>;

  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    pending: {
      label: "Pending",
      className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
      icon: Clock,
    },
    ready: {
      label: "Ready",
      className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      icon: Package,
    },
    dispatched: {
      label: "Dispatched",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: Truck,
    },
    delivered: {
      label: "Delivered",
      className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      icon: CheckCircle2,
    },
    rto: {
      label: "RTO",
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      icon: XCircle,
    },
  };

  const { label, className, icon: Icon } = config[status] || config.pending;

  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium", className)}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

// Address Status Badge
function AddressStatusBadge({ submitted }: { submitted: boolean }) {
  return submitted ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
      <CheckCircle2 className="w-3 h-3" />
      Submitted
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
      <AlertCircle className="w-3 h-3" />
      Pending
    </span>
  );
}

// Attendance Badge
function AttendanceBadge({ attending }: { attending: boolean | null }) {
  if (attending === null) return <span className="text-slate-400 text-sm">—</span>;

  return attending ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
      <Check className="w-3 h-3" />
      Yes
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
      <X className="w-3 h-3" />
      No
    </span>
  );
}

// Filter Dropdown Component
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
        {value && <span className="font-medium">: {options.find((o) => o.value === value)?.label}</span>}
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-20 py-1"
            >
              <button
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50",
                  !value && "bg-slate-50 dark:bg-slate-700/50"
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
                    "w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50",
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
export default function ConvocationPage() {
  const [data] = useState<ConvocationRecord[]>(sampleData);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Filters
  const [courseFilter, setCourseFilter] = useState("");
  const [addressFilter, setAddressFilter] = useState("");
  const [attendingFilter, setAttendingFilter] = useState("");
  const [dispatchFilter, setDispatchFilter] = useState("");

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Get unique courses for filter
  const courses = useMemo(() => {
    const unique = Array.from(new Set(data.map((d) => d.skillCourse)));
    return unique.map((c) => ({ value: c, label: c }));
  }, [data]);

  // Filter and search data
  const filteredData = useMemo(() => {
    return data.filter((record) => {
      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchFields = [
          record.convocationNumber,
          record.name,
          record.email,
          record.amasiNumber,
          record.phone,
          record.city,
        ];
        if (!searchFields.some((field) => field?.toLowerCase().includes(query))) {
          return false;
        }
      }

      // Course filter
      if (courseFilter && record.skillCourse !== courseFilter) return false;

      // Address filter
      if (addressFilter === "submitted" && !record.addressSubmitted) return false;
      if (addressFilter === "pending" && record.addressSubmitted) return false;

      // Attending filter
      if (attendingFilter === "yes" && record.attending !== true) return false;
      if (attendingFilter === "no" && record.attending !== false) return false;
      if (attendingFilter === "unknown" && record.attending !== null) return false;

      // Dispatch filter
      if (dispatchFilter && record.dispatchStatus !== dispatchFilter) return false;

      return true;
    });
  }, [data, searchQuery, courseFilter, addressFilter, attendingFilter, dispatchFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Stats
  const stats = useMemo(() => {
    return {
      total: data.length,
      addressSubmitted: data.filter((d) => d.addressSubmitted).length,
      attending: data.filter((d) => d.attending === true).length,
      readyForDispatch: data.filter((d) => d.dispatchStatus === "ready").length,
      dispatched: data.filter((d) => d.dispatchStatus === "dispatched").length,
      delivered: data.filter((d) => d.dispatchStatus === "delivered").length,
    };
  }, [data]);

  // Selection handlers
  const toggleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map((d) => d.id)));
    }
  };

  const toggleSelectRow = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  // Clear filters
  const clearFilters = () => {
    setSearchQuery("");
    setCourseFilter("");
    setAddressFilter("");
    setAttendingFilter("");
    setDispatchFilter("");
  };

  const hasFilters = searchQuery || courseFilter || addressFilter || attendingFilter || dispatchFilter;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading records...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Convocation Master</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage all convocation candidates, addresses, and dispatch status
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Upload className="w-4 h-4" />
            Import
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-teal-500">
            <Send className="w-4 h-4" />
            Send Forms
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatsCard title="Total Candidates" value={stats.total} icon={Users} color="text-blue-600" bgColor="bg-blue-100 dark:bg-blue-900/30" />
        <StatsCard title="Address Submitted" value={stats.addressSubmitted} icon={MapPin} color="text-emerald-600" bgColor="bg-emerald-100 dark:bg-emerald-900/30" />
        <StatsCard title="Attending" value={stats.attending} icon={Calendar} color="text-purple-600" bgColor="bg-purple-100 dark:bg-purple-900/30" />
        <StatsCard title="Ready to Dispatch" value={stats.readyForDispatch} icon={Package} color="text-amber-600" bgColor="bg-amber-100 dark:bg-amber-900/30" />
        <StatsCard title="Dispatched" value={stats.dispatched} icon={Truck} color="text-blue-600" bgColor="bg-blue-100 dark:bg-blue-900/30" />
        <StatsCard title="Delivered" value={stats.delivered} icon={CheckCircle2} color="text-emerald-600" bgColor="bg-emerald-100 dark:bg-emerald-900/30" />
      </div>

      {/* Filters Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by name, email, AMASI #, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <FilterDropdown
              label="Course"
              options={courses}
              value={courseFilter}
              onChange={setCourseFilter}
            />
            <FilterDropdown
              label="Address"
              options={[
                { value: "submitted", label: "Submitted" },
                { value: "pending", label: "Pending" },
              ]}
              value={addressFilter}
              onChange={setAddressFilter}
            />
            <FilterDropdown
              label="Attending"
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
                { value: "unknown", label: "Unknown" },
              ]}
              value={attendingFilter}
              onChange={setAttendingFilter}
            />
            <FilterDropdown
              label="Dispatch"
              options={[
                { value: "ready", label: "Ready" },
                { value: "dispatched", label: "Dispatched" },
                { value: "delivered", label: "Delivered" },
                { value: "rto", label: "RTO" },
              ]}
              value={dispatchFilter}
              onChange={setDispatchFilter}
            />

            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-slate-500">
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Active filters summary */}
        {hasFilters && (
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <p className="text-sm text-slate-500">
              Showing <span className="font-medium text-slate-900 dark:text-white">{filteredData.length}</span> of{" "}
              <span className="font-medium text-slate-900 dark:text-white">{data.length}</span> records
            </p>
          </div>
        )}
      </motion.div>

      {/* Bulk Actions */}
      <AnimatePresence>
        {selectedRows.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between"
          >
            <p className="text-sm font-medium text-primary">
              {selectedRows.size} record{selectedRows.size > 1 ? "s" : ""} selected
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Mail className="w-4 h-4" />
                Send Form
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Package className="w-4 h-4" />
                Mark Ready
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export Selected
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setSelectedRows(new Set())}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Data Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Convocation #
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Candidate
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Address
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Attending
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Dispatch
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedData.map((record) => (
                <tr
                  key={record.id}
                  className={cn(
                    "hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors",
                    selectedRows.has(record.id) && "bg-primary/5"
                  )}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(record.id)}
                      onChange={() => toggleSelectRow(record.id)}
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm font-medium text-primary">{record.convocationNumber}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white font-semibold text-xs">
                        {record.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">{record.name}</p>
                        <p className="text-xs text-slate-500">{record.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-slate-900 dark:text-white">{record.skillCourse}</p>
                      <p className="text-xs text-slate-500">{record.category}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <AddressStatusBadge submitted={record.addressSubmitted} />
                  </td>
                  <td className="px-4 py-3">
                    <AttendanceBadge attending={record.attending} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <StatusBadge status={record.dispatchStatus} />
                      {record.trackingNumber && (
                        <p className="text-xs font-mono text-slate-500">{record.trackingNumber}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {record.city ? (
                      <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                        <MapPin className="w-3 h-3" />
                        {record.city}, {record.state}
                      </div>
                    ) : (
                      <span className="text-slate-400 text-sm">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit className="w-4 h-4" />
                      </Button>
                      {!record.addressSubmitted && (
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-primary">
                          <Mail className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">
              {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, filteredData.length)} of{" "}
              {filteredData.length}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
              >
                <ChevronsLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
              >
                <ChevronsRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
