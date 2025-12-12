"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Printer,
  Mail,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Eye,
  MoreVertical,
  QrCode,
  Award,
  GraduationCap,
  Users,
  RefreshCw,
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
interface CertificateRecord {
  id: string;
  convocationNumber: string;
  name: string;
  email: string;
  course: string;
  category: string;
  certificateStatus: "pending" | "generated" | "sent";
  certificateNumber?: string;
  generatedAt?: string;
  downloadUrl?: string;
}

// Sample data
const sampleRecords: CertificateRecord[] = [
  {
    id: "1",
    convocationNumber: "119AEC1001",
    name: "Dr. Surabhi Matta",
    email: "drsurabhimatta@gmail.com",
    course: "119 FMAS Chandigarh",
    category: "Surgeon",
    certificateStatus: "generated",
    certificateNumber: "FMAS/2024/119/001",
    generatedAt: "2024-12-10T10:30:00",
    downloadUrl: "#",
  },
  {
    id: "2",
    convocationNumber: "119AEC1002",
    name: "Dr. Arpan Singh Josan",
    email: "arpan.josan@gmail.com",
    course: "119 FMAS Chandigarh",
    category: "Surgeon",
    certificateStatus: "sent",
    certificateNumber: "FMAS/2024/119/002",
    generatedAt: "2024-12-10T10:32:00",
    downloadUrl: "#",
  },
  {
    id: "3",
    convocationNumber: "119AEC1003",
    name: "Dr. Amrit Suman",
    email: "amrit.suman@gmail.com",
    course: "119 FMAS Chandigarh",
    category: "Gynaecology",
    certificateStatus: "pending",
  },
  {
    id: "4",
    convocationNumber: "120AEC1001",
    name: "Dr. Shubham Kumar Roy",
    email: "shubhamroy73044@gmail.com",
    course: "120 FMAS Kolkata",
    category: "Surgeon",
    certificateStatus: "pending",
  },
  {
    id: "5",
    convocationNumber: "120AEC1002",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@gmail.com",
    course: "120 FMAS Kolkata",
    category: "Gynaecology",
    certificateStatus: "generated",
    certificateNumber: "FMAS/2024/120/001",
    generatedAt: "2024-12-11T14:20:00",
    downloadUrl: "#",
  },
];

// Stats Card
function StatCard({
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
function StatusBadge({ status }: { status: CertificateRecord["certificateStatus"] }) {
  const config = {
    pending: {
      label: "Pending",
      className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      icon: Clock,
    },
    generated: {
      label: "Generated",
      className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      icon: CheckCircle2,
    },
    sent: {
      label: "Sent",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: Mail,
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

// Certificate Preview Modal
function CertificatePreviewModal({
  isOpen,
  onClose,
  record,
}: {
  isOpen: boolean;
  onClose: () => void;
  record: CertificateRecord | null;
}) {
  if (!isOpen || !record) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Certificate Preview</h2>
              <p className="text-sm text-slate-500">{record.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          {/* Certificate Preview */}
          <div className="p-6">
            <div className="aspect-[1.414/1] bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center relative overflow-hidden">
              {/* Certificate Design Preview */}
              <div className="text-center p-8">
                {/* Logo placeholder */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center">
                  <Award className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-sm uppercase tracking-[0.3em] text-slate-500 mb-2">
                  Association of Minimal Access Surgeons of India
                </h2>
                <h1 className="text-2xl font-serif font-bold text-slate-800 dark:text-white mb-6">
                  Certificate of Completion
                </h1>

                <p className="text-slate-600 dark:text-slate-400 mb-4">This is to certify that</p>

                <h2 className="text-3xl font-serif font-bold text-primary mb-4">{record.name}</h2>

                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  has successfully completed the<br />
                  <span className="font-semibold text-slate-800 dark:text-white">
                    Fellowship in Minimal Access Surgery (FMAS)
                  </span>
                </p>

                <p className="text-sm text-slate-500">
                  Certificate No: {record.certificateNumber || "FMAS/2024/XXX/XXX"}
                </p>

                {/* QR Code placeholder */}
                <div className="absolute bottom-6 right-6 w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                  <QrCode className="w-8 h-8 text-slate-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
            <div className="text-sm text-slate-500">
              {record.certificateStatus === "generated" && (
                <span>Generated on {new Date(record.generatedAt!).toLocaleDateString("en-IN")}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2">
                <Printer className="w-4 h-4" />
                Print
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </Button>
              <Button className="gap-2 bg-gradient-to-r from-primary to-teal-500">
                <Mail className="w-4 h-4" />
                Send to Candidate
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Main Component
export default function CertificatesPage() {
  const [records] = useState<CertificateRecord[]>(sampleRecords);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [courseFilter, setCourseFilter] = useState<string>("");
  const [previewRecord, setPreviewRecord] = useState<CertificateRecord | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Stats
  const stats = useMemo(() => {
    return {
      total: records.length,
      pending: records.filter((r) => r.certificateStatus === "pending").length,
      generated: records.filter((r) => r.certificateStatus === "generated").length,
      sent: records.filter((r) => r.certificateStatus === "sent").length,
    };
  }, [records]);

  // Unique courses
  const courses = useMemo(() => {
    return Array.from(new Set(records.map((r) => r.course)));
  }, [records]);

  // Filtered records
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !record.name.toLowerCase().includes(query) &&
          !record.convocationNumber.toLowerCase().includes(query) &&
          !record.email.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      if (statusFilter && record.certificateStatus !== statusFilter) return false;
      if (courseFilter && record.course !== courseFilter) return false;
      return true;
    });
  }, [records, searchQuery, statusFilter, courseFilter]);

  // Toggle selection
  const toggleSelection = (id: string) => {
    setSelectedRecords((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Select all
  const toggleSelectAll = () => {
    if (selectedRecords.length === filteredRecords.length) {
      setSelectedRecords([]);
    } else {
      setSelectedRecords(filteredRecords.map((r) => r.id));
    }
  };

  // Generate certificates
  const handleGenerateCertificates = async () => {
    setIsGenerating(true);
    // Simulate generation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);
    setSelectedRecords([]);
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Certificate Generation</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Generate and manage FMAS certificates for convocation
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export List
          </Button>
          <Button
            className="gap-2 bg-gradient-to-r from-primary to-teal-500"
            disabled={selectedRecords.length === 0 || isGenerating}
            onClick={handleGenerateCertificates}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Generate Selected ({selectedRecords.length})
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Records"
          value={stats.total}
          icon={Users}
          color="text-blue-600"
          bgColor="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          color="text-amber-600"
          bgColor="bg-amber-100 dark:bg-amber-900/30"
        />
        <StatCard
          title="Generated"
          value={stats.generated}
          icon={CheckCircle2}
          color="text-emerald-600"
          bgColor="bg-emerald-100 dark:bg-emerald-900/30"
        />
        <StatCard
          title="Sent"
          value={stats.sent}
          icon={Mail}
          color="text-blue-600"
          bgColor="bg-blue-100 dark:bg-blue-900/30"
        />
      </div>

      {/* Filters */}
      <motion.div
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by name, convocation #, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent"
            >
              <option value="">All Courses</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="generated">Generated</option>
              <option value="sent">Sent</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Bulk Actions */}
      <AnimatePresence>
        {selectedRecords.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-gradient-to-r from-primary to-teal-500 rounded-xl p-4 flex items-center justify-between text-white"
          >
            <p className="font-medium">{selectedRecords.length} records selected</p>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="text-white hover:bg-white/20 gap-2"
                onClick={handleGenerateCertificates}
                disabled={isGenerating}
              >
                <FileText className="w-4 h-4" />
                Generate
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 gap-2">
                <Mail className="w-4 h-4" />
                Send All
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => setSelectedRecords([])}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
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
                    checked={selectedRecords.length === filteredRecords.length && filteredRecords.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Convocation #
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Candidate
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Certificate #
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className={cn(
                    "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
                    selectedRecords.includes(record.id) && "bg-primary/5"
                  )}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRecords.includes(record.id)}
                      onChange={() => toggleSelection(record.id)}
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm font-medium text-primary">
                      {record.convocationNumber}
                    </span>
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
                      <p className="text-sm text-slate-900 dark:text-white">{record.course}</p>
                      <p className="text-xs text-slate-500">{record.category}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {record.certificateNumber ? (
                      <span className="font-mono text-sm text-slate-600 dark:text-slate-400">
                        {record.certificateNumber}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-sm">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={record.certificateStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setPreviewRecord(record)}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4 text-slate-500" />
                      </button>
                      {record.downloadUrl && (
                        <button
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Download"
                        >
                          <Download className="w-4 h-4 text-slate-500" />
                        </button>
                      )}
                      <button
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="More"
                      >
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing {filteredRecords.length} of {records.length} records
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Preview Modal */}
      <CertificatePreviewModal
        isOpen={!!previewRecord}
        onClose={() => setPreviewRecord(null)}
        record={previewRecord}
      />
    </motion.div>
  );
}
