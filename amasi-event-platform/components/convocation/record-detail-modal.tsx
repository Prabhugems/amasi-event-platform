"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Edit,
  Save,
  Send,
  Printer,
  Copy,
  Clock,
  Award,
  Building,
  FileText,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  address: {
    line1: string;
    line2: string;
    line3: string;
    city: string;
    state: string;
    pincode: string;
  } | null;
  addressSubmitted: boolean;
  attending: boolean | null;
  dispatchStatus: "pending" | "ready" | "dispatched" | "delivered" | "rto" | null;
  trackingNumber: string | null;
  dispatchDate: string | null;
  deliveryDate: string | null;
  updatedAt: string;
  createdAt: string;
}

interface RecordDetailModalProps {
  record: ConvocationRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (record: ConvocationRecord) => void;
  onSendForm?: (record: ConvocationRecord) => void;
}

// Status Badge
function StatusBadge({ status }: { status: string | null }) {
  if (!status) return null;

  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    pending: {
      label: "Pending",
      className: "bg-slate-100 text-slate-600",
      icon: Clock,
    },
    ready: {
      label: "Ready for Dispatch",
      className: "bg-amber-100 text-amber-700",
      icon: Package,
    },
    dispatched: {
      label: "Dispatched",
      className: "bg-blue-100 text-blue-700",
      icon: Truck,
    },
    delivered: {
      label: "Delivered",
      className: "bg-emerald-100 text-emerald-700",
      icon: CheckCircle2,
    },
    rto: {
      label: "Returned (RTO)",
      className: "bg-red-100 text-red-700",
      icon: XCircle,
    },
  };

  const { label, className, icon: Icon } = config[status] || config.pending;

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium", className)}>
      <Icon className="w-4 h-4" />
      {label}
    </span>
  );
}

// Info Row Component
function InfoRow({
  icon: Icon,
  label,
  value,
  mono,
  link,
}: {
  icon: React.ElementType;
  label: string;
  value: string | null | undefined;
  mono?: boolean;
  link?: string;
}) {
  if (!value) return null;

  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <Icon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "text-primary hover:underline flex items-center gap-1",
              mono && "font-mono"
            )}
          >
            {value}
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <p className={cn("text-slate-900 dark:text-white", mono && "font-mono")}>{value}</p>
        )}
      </div>
    </div>
  );
}

export function RecordDetailModal({
  record,
  isOpen,
  onClose,
  onSave,
  onSendForm,
}: RecordDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedRecord, setEditedRecord] = useState<ConvocationRecord | null>(null);
  const [activeTab, setActiveTab] = useState<"details" | "address" | "dispatch">("details");

  // Initialize edited record when modal opens
  const handleEdit = () => {
    setEditedRecord(record);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedRecord && onSave) {
      onSave(editedRecord);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedRecord(null);
    setIsEditing(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (!record) return null;

  const tabs = [
    { id: "details", label: "Details" },
    { id: "address", label: "Address" },
    { id: "dispatch", label: "Dispatch" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white text-xl font-bold">
                    {record.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{record.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-sm text-primary">{record.convocationNumber}</span>
                      <button
                        onClick={() => copyToClipboard(record.convocationNumber)}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                      >
                        <Copy className="w-3 h-3 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              {/* Status */}
              <div className="flex items-center gap-3 mt-4">
                {record.addressSubmitted ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    Address Submitted
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                    <AlertCircle className="w-3 h-3" />
                    Address Pending
                  </span>
                )}
                {record.attending !== null && (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                      record.attending
                        ? "bg-primary/10 text-primary"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {record.attending ? "Attending Convocation" : "Not Attending"}
                  </span>
                )}
                <StatusBadge status={record.dispatchStatus} />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex-shrink-0 px-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={cn(
                      "px-4 py-3 text-sm font-medium transition-colors relative",
                      activeTab === tab.id
                        ? "text-primary"
                        : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {/* Details Tab */}
              {activeTab === "details" && (
                <div className="space-y-1">
                  <InfoRow icon={User} label="Full Name" value={record.name} />
                  <InfoRow icon={Mail} label="Email" value={record.email} link={`mailto:${record.email}`} />
                  <InfoRow icon={Phone} label="Phone" value={record.phone} link={`tel:${record.phone}`} />
                  <InfoRow icon={Award} label="AMASI Number" value={record.amasiNumber} mono />
                  <InfoRow icon={GraduationCap} label="Category" value={record.category} />
                  <InfoRow icon={Building} label="Skill Course" value={record.skillCourse} />
                  <InfoRow
                    icon={Calendar}
                    label="Last Updated"
                    value={new Date(record.updatedAt).toLocaleString("en-IN")}
                  />
                </div>
              )}

              {/* Address Tab */}
              {activeTab === "address" && (
                <div>
                  {record.address ? (
                    <div className="space-y-4">
                      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                        <p className="text-sm text-slate-900 dark:text-white whitespace-pre-line">
                          {record.address.line1}
                          {record.address.line2 && `\n${record.address.line2}`}
                          {record.address.line3 && `\n${record.address.line3}`}
                          {`\n${record.address.city}, ${record.address.state}`}
                          {`\nPIN: ${record.address.pincode}`}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">City</p>
                          <p className="text-slate-900 dark:text-white">{record.address.city}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">State</p>
                          <p className="text-slate-900 dark:text-white">{record.address.state}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">PIN Code</p>
                          <p className="font-mono text-slate-900 dark:text-white">{record.address.pincode}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Phone</p>
                          <p className="text-slate-900 dark:text-white">{record.phone}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MapPin className="w-12 h-12 mx-auto text-slate-300" />
                      <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">
                        No Address Submitted
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        The candidate has not submitted their address yet.
                      </p>
                      {onSendForm && (
                        <Button
                          className="mt-4 gap-2"
                          onClick={() => onSendForm(record)}
                        >
                          <Send className="w-4 h-4" />
                          Send Address Form
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Dispatch Tab */}
              {activeTab === "dispatch" && (
                <div className="space-y-4">
                  {record.dispatchStatus ? (
                    <>
                      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-4">
                          <StatusBadge status={record.dispatchStatus} />
                          {record.trackingNumber && (
                            <a
                              href={`https://www.dtdc.in/tracking.asp?strCnno=${record.trackingNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline text-sm flex items-center gap-1"
                            >
                              Track Shipment
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        {record.trackingNumber && (
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-sm text-slate-500">Tracking #:</span>
                            <code className="px-2 py-1 bg-white dark:bg-slate-900 rounded text-sm font-mono">
                              {record.trackingNumber}
                            </code>
                            <button
                              onClick={() => copyToClipboard(record.trackingNumber!)}
                              className="p-1 hover:bg-white dark:hover:bg-slate-900 rounded"
                            >
                              <Copy className="w-3 h-3 text-slate-400" />
                            </button>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          {record.dispatchDate && (
                            <div>
                              <p className="text-slate-500">Dispatch Date</p>
                              <p className="text-slate-900 dark:text-white">
                                {new Date(record.dispatchDate).toLocaleDateString("en-IN")}
                              </p>
                            </div>
                          )}
                          {record.deliveryDate && (
                            <div>
                              <p className="text-slate-500">Delivery Date</p>
                              <p className="text-slate-900 dark:text-white">
                                {new Date(record.deliveryDate).toLocaleDateString("en-IN")}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Dispatch Timeline */}
                      <div className="relative pl-6 space-y-4">
                        <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-700" />

                        <div className="relative flex items-start gap-3">
                          <div className="absolute -left-4 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">Ready for Dispatch</p>
                            <p className="text-xs text-slate-500">Address verified and certificate ready</p>
                          </div>
                        </div>

                        {record.dispatchDate && (
                          <div className="relative flex items-start gap-3">
                            <div className="absolute -left-4 w-4 h-4 rounded-full bg-blue-500 border-2 border-white dark:border-slate-900" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">Dispatched</p>
                              <p className="text-xs text-slate-500">
                                {new Date(record.dispatchDate).toLocaleDateString("en-IN")}
                              </p>
                            </div>
                          </div>
                        )}

                        {record.dispatchStatus === "delivered" && (
                          <div className="relative flex items-start gap-3">
                            <div className="absolute -left-4 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">Delivered</p>
                              <p className="text-xs text-slate-500">
                                {record.deliveryDate
                                  ? new Date(record.deliveryDate).toLocaleDateString("en-IN")
                                  : "Certificate delivered successfully"}
                              </p>
                            </div>
                          </div>
                        )}

                        {record.dispatchStatus === "rto" && (
                          <div className="relative flex items-start gap-3">
                            <div className="absolute -left-4 w-4 h-4 rounded-full bg-red-500 border-2 border-white dark:border-slate-900" />
                            <div>
                              <p className="font-medium text-red-600">Returned to Origin</p>
                              <p className="text-xs text-slate-500">
                                Delivery failed - needs address verification
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Package className="w-12 h-12 mx-auto text-slate-300" />
                      <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">
                        Not Ready for Dispatch
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        {!record.addressSubmitted
                          ? "Waiting for address submission"
                          : record.attending
                          ? "Candidate will collect certificate at convocation"
                          : "Ready to mark for dispatch"}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {!record.addressSubmitted && onSendForm && (
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => onSendForm(record)}>
                      <Send className="w-4 h-4" />
                      Send Form
                    </Button>
                  )}
                  {record.address && (
                    <Button variant="outline" size="sm" className="gap-2">
                      <Printer className="w-4 h-4" />
                      Print Label
                    </Button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2" onClick={handleEdit}>
                    <Edit className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button size="sm" onClick={onClose}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default RecordDetailModal;
