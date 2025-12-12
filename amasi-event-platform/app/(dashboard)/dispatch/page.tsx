"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Search,
  Download,
  Printer,
  Tag,
  Mail,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  AlertTriangle,
  RefreshCw,
  X,
  Check,
  ExternalLink,
  FileText,
  Send,
  MoreVertical,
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
interface DispatchRecord {
  id: string;
  convocationNumber: string;
  name: string;
  email: string;
  phone: string;
  address: {
    line1: string;
    line2: string;
    line3: string;
    city: string;
    state: string;
    pincode: string;
  };
  skillCourse: string;
  status: "ready" | "dispatched" | "in_transit" | "delivered" | "rto";
  trackingNumber: string | null;
  dispatchDate: string | null;
  deliveryDate: string | null;
  labelPrinted: boolean;
}

// Sample data
const sampleDispatchData: DispatchRecord[] = [
  {
    id: "d1",
    convocationNumber: "119AEC1001",
    name: "Dr. Surabhi Matta",
    email: "drsurabhimatta@gmail.com",
    phone: "8120572275",
    address: {
      line1: "D 6/3",
      line2: "Beas",
      line3: "Beas Hospital",
      city: "Amritsar",
      state: "Punjab",
      pincode: "143201",
    },
    skillCourse: "119 FMAS Chandigarh",
    status: "ready",
    trackingNumber: null,
    dispatchDate: null,
    deliveryDate: null,
    labelPrinted: false,
  },
  {
    id: "d2",
    convocationNumber: "120AEC1001",
    name: "Dr. Shubham Kumar Roy",
    email: "shubham.roy@gmail.com",
    phone: "9883808731",
    address: {
      line1: "45 Park Street",
      line2: "Near City Mall",
      line3: "",
      city: "Kolkata",
      state: "West Bengal",
      pincode: "700016",
    },
    skillCourse: "120 FMAS Kolkata",
    status: "ready",
    trackingNumber: null,
    dispatchDate: null,
    deliveryDate: null,
    labelPrinted: true,
  },
  {
    id: "d3",
    convocationNumber: "119AEC1003",
    name: "Dr. Amrit Suman",
    email: "amrit.suman@gmail.com",
    phone: "9988776655",
    address: {
      line1: "B-12, Model Town",
      line2: "Phase 2",
      line3: "",
      city: "Jalandhar",
      state: "Punjab",
      pincode: "144003",
    },
    skillCourse: "119 FMAS Chandigarh",
    status: "dispatched",
    trackingNumber: "DT123456789",
    dispatchDate: "2024-12-10",
    deliveryDate: null,
    labelPrinted: true,
  },
  {
    id: "d4",
    convocationNumber: "120AEC1003",
    name: "Dr. Arun Sharma",
    email: "arun.sharma@gmail.com",
    phone: "9876509876",
    address: {
      line1: "Hill Cart Road",
      line2: "Near Railway Station",
      line3: "",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734001",
    },
    skillCourse: "120 FMAS Kolkata",
    status: "in_transit",
    trackingNumber: "DT789123456",
    dispatchDate: "2024-12-08",
    deliveryDate: null,
    labelPrinted: true,
  },
  {
    id: "d5",
    convocationNumber: "118AEC2001",
    name: "Dr. Kavita Singh",
    email: "kavita.singh@gmail.com",
    phone: "9123456789",
    address: {
      line1: "A-101, Green Park",
      line2: "Hauz Khas",
      line3: "",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110016",
    },
    skillCourse: "118 FMAS Delhi",
    status: "delivered",
    trackingNumber: "DT987654321",
    dispatchDate: "2024-12-01",
    deliveryDate: "2024-12-05",
    labelPrinted: true,
  },
  {
    id: "d6",
    convocationNumber: "117AEC3001",
    name: "Dr. Neha Gupta",
    email: "neha.gupta@gmail.com",
    phone: "9898989898",
    address: {
      line1: "303, Sea View Apartments",
      line2: "Bandra West",
      line3: "",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
    },
    skillCourse: "117 FMAS Mumbai",
    status: "rto",
    trackingNumber: "DT456789123",
    dispatchDate: "2024-11-25",
    deliveryDate: null,
    labelPrinted: true,
  },
];

// Pipeline Card Component
function PipelineCard({
  title,
  count,
  icon: Icon,
  color,
  bgColor,
  borderColor,
  active,
  onClick,
}: {
  title: string;
  count: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      variants={itemVariants}
      onClick={onClick}
      className={cn(
        "flex-1 min-w-[140px] p-4 rounded-xl border-2 transition-all text-left",
        active ? `${borderColor} ${bgColor}` : "border-transparent bg-white dark:bg-slate-900 hover:border-slate-200"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg", bgColor)}>
          <Icon className={cn("w-5 h-5", color)} />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{count}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
        </div>
      </div>
    </motion.button>
  );
}

// Status Badge Component
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    ready: {
      label: "Ready",
      className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      icon: Package,
    },
    dispatched: {
      label: "Dispatched",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: Send,
    },
    in_transit: {
      label: "In Transit",
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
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

  const { label, className, icon: Icon } = config[status] || config.ready;

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", className)}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

// Dispatch Card Component
function DispatchCard({
  record,
  selected,
  onSelect,
  onPrintLabel,
  onUpdateTracking,
}: {
  record: DispatchRecord;
  selected: boolean;
  onSelect: () => void;
  onPrintLabel: () => void;
  onUpdateTracking: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      variants={itemVariants}
      className={cn(
        "bg-white dark:bg-slate-900 rounded-xl border transition-all overflow-hidden",
        selected
          ? "border-primary ring-2 ring-primary/20"
          : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
      )}
    >
      {/* Card Header */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <input
            type="checkbox"
            checked={selected}
            onChange={onSelect}
            className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
          />

          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {record.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{record.name}</p>
                <p className="text-sm font-mono text-primary">{record.convocationNumber}</p>
              </div>
              <StatusBadge status={record.status} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {record.address.city}, {record.address.state}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {record.phone}
              </span>
            </div>

            {record.trackingNumber && (
              <div className="mt-2 flex items-center gap-2">
                <code className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono">
                  {record.trackingNumber}
                </code>
                <a
                  href={`https://www.dtdc.in/tracking.asp?strCnno=${record.trackingNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-xs flex items-center gap-1"
                >
                  Track <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>

          {/* Expand Button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronDown className={cn("w-5 h-5 transition-transform", expanded && "rotate-180")} />
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-100 dark:border-slate-800"
          >
            <div className="p-4 space-y-4">
              {/* Full Address */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Delivery Address</p>
                <p className="text-sm text-slate-900 dark:text-white">
                  {record.address.line1}
                  <br />
                  {record.address.line2}
                  {record.address.line3 && (
                    <>
                      <br />
                      {record.address.line3}
                    </>
                  )}
                  <br />
                  {record.address.city}, {record.address.state} - {record.address.pincode}
                </p>
              </div>

              {/* Course Info */}
              <div className="flex items-center gap-2 text-sm">
                <FileText className="w-4 h-4 text-slate-400" />
                <span className="text-slate-600 dark:text-slate-400">{record.skillCourse}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2">
                {record.status === "ready" && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2"
                      onClick={onPrintLabel}
                    >
                      <Printer className="w-4 h-4" />
                      {record.labelPrinted ? "Reprint Label" : "Print Label"}
                    </Button>
                    <Button
                      size="sm"
                      className="gap-2 bg-gradient-to-r from-primary to-teal-500"
                      onClick={onUpdateTracking}
                    >
                      <Tag className="w-4 h-4" />
                      Add Tracking
                    </Button>
                  </>
                )}
                {record.status === "dispatched" && (
                  <Button size="sm" variant="outline" className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Update Status
                  </Button>
                )}
                {record.status === "rto" && (
                  <Button size="sm" variant="outline" className="gap-2 text-amber-600 border-amber-200 hover:bg-amber-50">
                    <AlertTriangle className="w-4 h-4" />
                    Resolve RTO
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Tracking Input Modal
function TrackingModal({
  isOpen,
  onClose,
  onSubmit,
  selectedCount,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { trackingNumbers: string; dispatchDate: string }) => void;
  selectedCount: number;
}) {
  const [trackingNumbers, setTrackingNumbers] = useState("");
  const [dispatchDate, setDispatchDate] = useState(new Date().toISOString().split("T")[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Tracking Numbers</h2>
              <p className="text-sm text-slate-500">{selectedCount} certificates selected</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Dispatch Date
              </label>
              <Input
                type="date"
                value={dispatchDate}
                onChange={(e) => setDispatchDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Tracking Numbers
              </label>
              <textarea
                value={trackingNumbers}
                onChange={(e) => setTrackingNumbers(e.target.value)}
                placeholder="Enter one tracking number per line..."
                className="w-full h-32 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="mt-1 text-xs text-slate-500">
                Enter tracking numbers in the same order as selected certificates
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-gradient-to-r from-primary to-teal-500"
              onClick={() => onSubmit({ trackingNumbers, dispatchDate })}
            >
              Update & Dispatch
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Main Component
export default function DispatchPage() {
  const [data] = useState<DispatchRecord[]>(sampleDispatchData);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showTrackingModal, setShowTrackingModal] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Stats
  const stats = useMemo(() => {
    return {
      ready: data.filter((d) => d.status === "ready").length,
      dispatched: data.filter((d) => d.status === "dispatched").length,
      inTransit: data.filter((d) => d.status === "in_transit").length,
      delivered: data.filter((d) => d.status === "delivered").length,
      rto: data.filter((d) => d.status === "rto").length,
    };
  }, [data]);

  // Filtered data
  const filteredData = useMemo(() => {
    return data.filter((record) => {
      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchFields = [
          record.convocationNumber,
          record.name,
          record.email,
          record.phone,
          record.trackingNumber,
          record.address.city,
        ];
        if (!searchFields.some((field) => field?.toLowerCase().includes(query))) {
          return false;
        }
      }

      // Status filter
      if (statusFilter !== "all" && record.status !== statusFilter) return false;

      return true;
    });
  }, [data, searchQuery, statusFilter]);

  // Selection handlers
  const toggleSelectAll = () => {
    if (selectedIds.size === filteredData.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredData.map((d) => d.id)));
    }
  };

  const toggleSelectRecord = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  // Handle tracking update
  const handleTrackingSubmit = (trackingData: { trackingNumbers: string; dispatchDate: string }) => {
    console.log("Updating tracking:", trackingData);
    setShowTrackingModal(false);
    setSelectedIds(new Set());
    // In real app, would make API call here
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading dispatch queue...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dispatch Management</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Process certificate dispatch, print labels, and track deliveries
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Printer className="w-4 h-4" />
            Print Labels
          </Button>
        </div>
      </div>

      {/* Pipeline Cards */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        <PipelineCard
          title="Ready"
          count={stats.ready}
          icon={Package}
          color="text-amber-600"
          bgColor="bg-amber-100 dark:bg-amber-900/30"
          borderColor="border-amber-400"
          active={statusFilter === "ready"}
          onClick={() => setStatusFilter(statusFilter === "ready" ? "all" : "ready")}
        />
        <PipelineCard
          title="Dispatched"
          count={stats.dispatched}
          icon={Send}
          color="text-blue-600"
          bgColor="bg-blue-100 dark:bg-blue-900/30"
          borderColor="border-blue-400"
          active={statusFilter === "dispatched"}
          onClick={() => setStatusFilter(statusFilter === "dispatched" ? "all" : "dispatched")}
        />
        <PipelineCard
          title="In Transit"
          count={stats.inTransit}
          icon={Truck}
          color="text-purple-600"
          bgColor="bg-purple-100 dark:bg-purple-900/30"
          borderColor="border-purple-400"
          active={statusFilter === "in_transit"}
          onClick={() => setStatusFilter(statusFilter === "in_transit" ? "all" : "in_transit")}
        />
        <PipelineCard
          title="Delivered"
          count={stats.delivered}
          icon={CheckCircle2}
          color="text-emerald-600"
          bgColor="bg-emerald-100 dark:bg-emerald-900/30"
          borderColor="border-emerald-400"
          active={statusFilter === "delivered"}
          onClick={() => setStatusFilter(statusFilter === "delivered" ? "all" : "delivered")}
        />
        <PipelineCard
          title="RTO"
          count={stats.rto}
          icon={XCircle}
          color="text-red-600"
          bgColor="bg-red-100 dark:bg-red-900/30"
          borderColor="border-red-400"
          active={statusFilter === "rto"}
          onClick={() => setStatusFilter(statusFilter === "rto" ? "all" : "rto")}
        />
      </div>

      {/* Search and Actions Bar */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by name, tracking #, city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Select All */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedIds.size === filteredData.length && filteredData.length > 0}
                onChange={toggleSelectAll}
                className="rounded border-slate-300 text-primary focus:ring-primary"
              />
              Select All ({filteredData.length})
            </label>

            {statusFilter !== "all" && (
              <Button variant="ghost" size="sm" onClick={() => setStatusFilter("all")}>
                <X className="w-4 h-4 mr-1" />
                Clear Filter
              </Button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Bulk Actions Bar */}
      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-gradient-to-r from-primary to-teal-500 rounded-xl p-4 flex items-center justify-between text-white"
          >
            <p className="font-medium">
              {selectedIds.size} certificate{selectedIds.size > 1 ? "s" : ""} selected
            </p>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" className="gap-2 bg-white/20 hover:bg-white/30 text-white border-0">
                <Printer className="w-4 h-4" />
                Print Labels
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="gap-2 bg-white text-primary hover:bg-white/90 border-0"
                onClick={() => setShowTrackingModal(true)}
              >
                <Tag className="w-4 h-4" />
                Add Tracking & Dispatch
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={() => setSelectedIds(new Set())}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dispatch Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredData.map((record) => (
          <DispatchCard
            key={record.id}
            record={record}
            selected={selectedIds.has(record.id)}
            onSelect={() => toggleSelectRecord(record.id)}
            onPrintLabel={() => console.log("Print label:", record.id)}
            onUpdateTracking={() => {
              setSelectedIds(new Set([record.id]));
              setShowTrackingModal(true);
            }}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredData.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 mx-auto text-slate-300" />
          <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">No records found</h3>
          <p className="mt-2 text-sm text-slate-500">
            {searchQuery
              ? "Try adjusting your search query"
              : statusFilter !== "all"
              ? "No certificates in this status"
              : "No certificates ready for dispatch"}
          </p>
        </div>
      )}

      {/* Tracking Modal */}
      <TrackingModal
        isOpen={showTrackingModal}
        onClose={() => setShowTrackingModal(false)}
        onSubmit={handleTrackingSubmit}
        selectedCount={selectedIds.size}
      />
    </motion.div>
  );
}
