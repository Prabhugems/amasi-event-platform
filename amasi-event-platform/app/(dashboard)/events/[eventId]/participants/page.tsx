"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Badge,
  Award,
  User,
  Users,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// Types
interface Participant {
  id: string;
  registrationNumber: string;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  role: string;
  organization: string;
  city: string;
  state: string;
  checkedIn: boolean;
  checkedInAt: string | null;
  badgePrinted: boolean;
  certificateGenerated: boolean;
}

// Sample data
const sampleParticipants: Participant[] = [
  {
    id: "p1",
    registrationNumber: "MMAS-HPB-001",
    name: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@hospital.com",
    phone: "9876543210",
    ticketType: "Surgeon",
    role: "Delegate",
    organization: "Apollo Hospitals",
    city: "Hyderabad",
    state: "Telangana",
    checkedIn: true,
    checkedInAt: "2026-01-30T09:15:00",
    badgePrinted: true,
    certificateGenerated: false,
  },
  {
    id: "p2",
    registrationNumber: "MMAS-HPB-002",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@medical.in",
    phone: "9988776655",
    ticketType: "Gynaecology",
    role: "Delegate",
    organization: "KIMS Hospital",
    city: "Secunderabad",
    state: "Telangana",
    checkedIn: true,
    checkedInAt: "2026-01-30T09:30:00",
    badgePrinted: true,
    certificateGenerated: false,
  },
  {
    id: "p3",
    registrationNumber: "MMAS-HPB-003",
    name: "Dr. Suresh Reddy",
    email: "suresh.reddy@gmail.com",
    phone: "9123456789",
    ticketType: "Surgeon",
    role: "Faculty",
    organization: "Yashoda Hospitals",
    city: "Hyderabad",
    state: "Telangana",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
    certificateGenerated: false,
  },
  {
    id: "p4",
    registrationNumber: "MMAS-HPB-004",
    name: "Dr. Anita Desai",
    email: "anita.desai@healthcare.org",
    phone: "9876501234",
    ticketType: "Surgeon",
    role: "Delegate",
    organization: "Care Hospitals",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
    certificateGenerated: false,
  },
  {
    id: "p5",
    registrationNumber: "MMAS-HPB-005",
    name: "Dr. Vikram Singh",
    email: "vikram.singh@medicity.com",
    phone: "9012345678",
    ticketType: "Gynaecology",
    role: "Delegate",
    organization: "Medicity Hospital",
    city: "Chennai",
    state: "Tamil Nadu",
    checkedIn: true,
    checkedInAt: "2026-01-30T10:00:00",
    badgePrinted: true,
    certificateGenerated: false,
  },
  {
    id: "p6",
    registrationNumber: "MMAS-HPB-006",
    name: "Dr. Meena Patel",
    email: "meena.patel@fortis.com",
    phone: "9898989898",
    ticketType: "Surgeon",
    role: "Chairperson",
    organization: "Fortis Healthcare",
    city: "Mumbai",
    state: "Maharashtra",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
    certificateGenerated: false,
  },
  {
    id: "p7",
    registrationNumber: "MMAS-HPB-007",
    name: "Dr. Amit Joshi",
    email: "amit.joshi@max.com",
    phone: "9765432109",
    ticketType: "Surgeon",
    role: "Moderator",
    organization: "Max Healthcare",
    city: "New Delhi",
    state: "Delhi",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
    certificateGenerated: false,
  },
  {
    id: "p8",
    registrationNumber: "MMAS-HPB-008",
    name: "Dr. Sunita Rao",
    email: "sunita.rao@manipal.edu",
    phone: "9654321098",
    ticketType: "Gynaecology",
    role: "Faculty",
    organization: "Manipal Hospital",
    city: "Bangalore",
    state: "Karnataka",
    checkedIn: true,
    checkedInAt: "2026-01-30T08:45:00",
    badgePrinted: true,
    certificateGenerated: false,
  },
];

// Status Badge
function StatusBadge({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        active
          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
      )}
    >
      {active ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
      {label}
    </span>
  );
}

// Role Badge
function RoleBadge({ role }: { role: string }) {
  const colors: Record<string, string> = {
    Delegate: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Faculty: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Chairperson: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    Moderator: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  };

  return (
    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", colors[role] || colors.Delegate)}>
      {role}
    </span>
  );
}

// Main Component
export default function EventParticipantsPage() {
  const params = useParams();
  const eventId = params.eventId as string;
  const [participants] = useState<Participant[]>(sampleParticipants);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [ticketFilter, setTicketFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [checkinFilter, setCheckinFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Filtered participants
  const filteredParticipants = useMemo(() => {
    return participants.filter((p) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !p.name.toLowerCase().includes(query) &&
          !p.email.toLowerCase().includes(query) &&
          !p.phone.includes(query) &&
          !p.registrationNumber.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      if (ticketFilter && p.ticketType !== ticketFilter) return false;
      if (roleFilter && p.role !== roleFilter) return false;
      if (checkinFilter === "checked_in" && !p.checkedIn) return false;
      if (checkinFilter === "not_checked_in" && p.checkedIn) return false;
      return true;
    });
  }, [participants, searchQuery, ticketFilter, roleFilter, checkinFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredParticipants.length / rowsPerPage);
  const paginatedParticipants = filteredParticipants.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // Stats
  const stats = useMemo(() => ({
    total: participants.length,
    checkedIn: participants.filter((p) => p.checkedIn).length,
    badgesPrinted: participants.filter((p) => p.badgePrinted).length,
  }), [participants]);

  // Selection handlers
  const toggleSelectAll = () => {
    if (selectedRows.size === paginatedParticipants.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedParticipants.map((p) => p.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setTicketFilter("");
    setRoleFilter("");
    setCheckinFilter("");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading participants...</p>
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
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href={`/events/${eventId}`}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Participants</h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage event participants, check-ins, and badges
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Upload className="w-4 h-4" />
            Import CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-teal-500">
            <Plus className="w-4 h-4" />
            Add Participant
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
              <p className="text-xs text-slate-500">Total Participants</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.checkedIn}</p>
              <p className="text-xs text-slate-500">Checked In</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <Badge className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.badgesPrinted}</p>
              <p className="text-xs text-slate-500">Badges Printed</p>
            </div>
          </div>
        </motion.div>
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
              placeholder="Search by name, email, phone, registration #..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={ticketFilter}
              onChange={(e) => setTicketFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800"
            >
              <option value="">All Tickets</option>
              <option value="Surgeon">Surgeon</option>
              <option value="Gynaecology">Gynaecology</option>
            </select>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800"
            >
              <option value="">All Roles</option>
              <option value="Delegate">Delegate</option>
              <option value="Faculty">Faculty</option>
              <option value="Chairperson">Chairperson</option>
              <option value="Moderator">Moderator</option>
            </select>
            <select
              value={checkinFilter}
              onChange={(e) => setCheckinFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800"
            >
              <option value="">Check-in Status</option>
              <option value="checked_in">Checked In</option>
              <option value="not_checked_in">Not Checked In</option>
            </select>

            {(searchQuery || ticketFilter || roleFilter || checkinFilter) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-2 text-sm text-slate-500 hover:text-slate-700"
              >
                <RefreshCw className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing <span className="font-medium text-slate-900 dark:text-white">{filteredParticipants.length}</span> of{" "}
            <span className="font-medium text-slate-900 dark:text-white">{participants.length}</span> participants
          </p>
        </div>
      </motion.div>

      {/* Bulk Actions */}
      {selectedRows.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary to-teal-500 rounded-xl p-4 flex items-center justify-between text-white"
        >
          <p className="font-medium">{selectedRows.size} participant(s) selected</p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" className="gap-2 bg-white/20 hover:bg-white/30 text-white border-0">
              <Mail className="w-4 h-4" />
              Send Email
            </Button>
            <Button variant="secondary" size="sm" className="gap-2 bg-white/20 hover:bg-white/30 text-white border-0">
              <Badge className="w-4 h-4" />
              Generate Badges
            </Button>
            <Button variant="secondary" size="sm" className="gap-2 bg-white/20 hover:bg-white/30 text-white border-0">
              <Award className="w-4 h-4" />
              Generate Certificates
            </Button>
            <button
              onClick={() => setSelectedRows(new Set())}
              className="p-1.5 hover:bg-white/20 rounded"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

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
                    checked={selectedRows.size === paginatedParticipants.length && paginatedParticipants.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Registration #
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Participant
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Ticket / Role
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Organization
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Check-in
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Badge
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedParticipants.map((participant) => (
                <tr
                  key={participant.id}
                  className={cn(
                    "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
                    selectedRows.has(participant.id) && "bg-primary/5"
                  )}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(participant.id)}
                      onChange={() => toggleSelect(participant.id)}
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-primary">{participant.registrationNumber}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-white font-semibold text-xs">
                        {participant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">{participant.name}</p>
                        <p className="text-xs text-slate-500">{participant.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <p className="text-sm text-slate-900 dark:text-white">{participant.ticketType}</p>
                      <RoleBadge role={participant.role} />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-slate-900 dark:text-white">{participant.organization}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {participant.city}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge active={participant.checkedIn} label={participant.checkedIn ? "Yes" : "No"} />
                    {participant.checkedInAt && (
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(participant.checkedInAt).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge active={participant.badgePrinted} label={participant.badgePrinted ? "Printed" : "Pending"} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-slate-500" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-slate-500" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-slate-500" />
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
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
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
              {(currentPage - 1) * rowsPerPage + 1}-{Math.min(currentPage * rowsPerPage, filteredParticipants.length)} of{" "}
              {filteredParticipants.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
