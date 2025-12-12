"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  Search,
  CheckCircle2,
  XCircle,
  Printer,
  User,
  Mail,
  Phone,
  Ticket,
  Clock,
  RotateCcw,
  Maximize2,
  Settings,
  Volume2,
  VolumeX,
  AlertTriangle,
  Zap,
  Camera,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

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
  amasiNumber: string;
  checkedIn: boolean;
  checkedInAt: string | null;
  badgePrinted: boolean;
  photo?: string;
}

// Sample participants for demo
const sampleParticipants: Participant[] = [
  {
    id: "1",
    registrationNumber: "AMASICON26-1001",
    name: "Dr. Surabhi Matta",
    email: "drsurabhimatta@gmail.com",
    phone: "8120572275",
    ticketType: "Full Access",
    role: "Delegate",
    organization: "Beas Hospital",
    amasiNumber: "16131",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
  },
  {
    id: "2",
    registrationNumber: "AMASICON26-1002",
    name: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@hospital.com",
    phone: "9876543210",
    ticketType: "Full Access",
    role: "Faculty",
    organization: "Apollo Hospitals",
    amasiNumber: "12456",
    checkedIn: true,
    checkedInAt: "2026-02-15T09:30:00",
    badgePrinted: true,
  },
  {
    id: "3",
    registrationNumber: "AMASICON26-1003",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@kims.com",
    phone: "9123456789",
    ticketType: "Workshop Only",
    role: "Delegate",
    organization: "KIMS Hospital",
    amasiNumber: "14532",
    checkedIn: false,
    checkedInAt: null,
    badgePrinted: false,
  },
];

type CheckinStatus = "idle" | "scanning" | "found" | "not_found" | "already_checked_in" | "success" | "printing";

export default function StaffCheckinKiosk() {
  const [status, setStatus] = useState<CheckinStatus>("idle");
  const [searchQuery, setSearchQuery] = useState("");
  const [foundParticipant, setFoundParticipant] = useState<Participant | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoPrint, setAutoPrint] = useState(true);
  const [recentCheckins, setRecentCheckins] = useState<Participant[]>([]);
  const [stats, setStats] = useState({ total: 183, checkedIn: 45 });
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Simulate QR scan
  const simulateScan = (qrData: string) => {
    setStatus("scanning");
    
    setTimeout(() => {
      // Parse QR data: AMASI:EVENT:AMASI_NUMBER:REG_NUMBER
      const parts = qrData.split(":");
      const amasiNumber = parts[2];
      
      const participant = sampleParticipants.find(
        (p) => p.amasiNumber === amasiNumber || p.registrationNumber.includes(parts[3] || "")
      );

      if (participant) {
        setFoundParticipant(participant);
        if (participant.checkedIn) {
          setStatus("already_checked_in");
          playSound("warning");
        } else {
          setStatus("found");
          playSound("success");
        }
      } else {
        setStatus("not_found");
        playSound("error");
      }
    }, 500);
  };

  // Handle search
  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    const query = searchQuery.toLowerCase();
    const participant = sampleParticipants.find(
      (p) =>
        p.registrationNumber.toLowerCase().includes(query) ||
        p.name.toLowerCase().includes(query) ||
        p.amasiNumber.includes(query) ||
        p.phone.includes(query)
    );

    if (participant) {
      setFoundParticipant(participant);
      if (participant.checkedIn) {
        setStatus("already_checked_in");
      } else {
        setStatus("found");
      }
    } else {
      setStatus("not_found");
    }
  };

  // Confirm check-in
  const confirmCheckin = () => {
    if (!foundParticipant) return;

    setStatus("success");
    playSound("checkin");

    // Update participant
    const updatedParticipant = {
      ...foundParticipant,
      checkedIn: true,
      checkedInAt: new Date().toISOString(),
    };

    setFoundParticipant(updatedParticipant);
    setRecentCheckins((prev) => [updatedParticipant, ...prev.slice(0, 4)]);
    setStats((prev) => ({ ...prev, checkedIn: prev.checkedIn + 1 }));

    // Auto-print badge
    if (autoPrint) {
      setTimeout(() => {
        setStatus("printing");
        setTimeout(() => {
          // Update badge printed
          setFoundParticipant({ ...updatedParticipant, badgePrinted: true });
          // Reset after printing
          setTimeout(resetKiosk, 1500);
        }, 2000);
      }, 1000);
    } else {
      setTimeout(resetKiosk, 3000);
    }
  };

  // Print badge manually
  const printBadge = () => {
    if (!foundParticipant) return;
    setStatus("printing");
    playSound("print");
    setTimeout(() => {
      setFoundParticipant({ ...foundParticipant, badgePrinted: true });
      setTimeout(resetKiosk, 1500);
    }, 2000);
  };

  // Reset kiosk
  const resetKiosk = () => {
    setStatus("idle");
    setFoundParticipant(null);
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  // Play sound
  const playSound = (type: "success" | "error" | "warning" | "checkin" | "print") => {
    if (!soundEnabled) return;
    // In production, would play actual audio files
    console.log(`Playing ${type} sound`);
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        resetKiosk();
      }
      if (e.key === "Enter" && status === "found") {
        confirmCheckin();
      }
      if (e.key === "F11") {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [status]);

  // Demo: simulate QR scan with keyboard
  useEffect(() => {
    if (searchQuery === "DEMO") {
      simulateScan("AMASI:AMASICON2026:16131:1001");
      setSearchQuery("");
    }
    if (searchQuery === "DEMO2") {
      simulateScan("AMASI:AMASICON2026:14532:1003");
      setSearchQuery("");
    }
  }, [searchQuery]);

  const progressPercent = (stats.checkedIn / stats.total) * 100;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-3">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/events/evt_amasicon2026" className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-slate-400">Kiosk Active</span>
            </div>
            <div className="h-4 w-px bg-slate-700" />
            <span className="text-lg font-bold">AMASICON 2026 - Check-in</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Stats */}
            <div className="flex items-center gap-3 bg-slate-700/50 rounded-lg px-4 py-2">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">{stats.checkedIn}</p>
                <p className="text-xs text-slate-400">Checked In</p>
              </div>
              <div className="h-8 w-px bg-slate-600" />
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-slate-400">Total</p>
              </div>
            </div>

            {/* Controls */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              title={soundEnabled ? "Mute sounds" : "Enable sounds"}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              title="Toggle fullscreen"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title="Settings">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-6xl mx-auto mt-3">
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-primary to-teal-500 rounded-full"
            />
          </div>
          <p className="text-xs text-slate-500 mt-1 text-right">{progressPercent.toFixed(1)}% checked in</p>
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Scanner Area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Idle State - Waiting for Scan */}
              {status === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-slate-800 rounded-3xl p-8 text-center"
                >
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary/20 mb-6">
                    <QrCode className="w-16 h-16 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Ready to Scan</h2>
                  <p className="text-slate-400 mb-8">
                    Ask attendee to show their QR code from the <span className="text-primary font-medium">AMASI Member Portal</span>
                  </p>

                  {/* Search Bar */}
                  <div className="max-w-md mx-auto">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <Input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search by name, AMASI #, or registration #"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        className="pl-12 h-14 text-lg bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 rounded-xl"
                      />
                      <Button
                        onClick={handleSearch}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary"
                      >
                        Search
                      </Button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Type "DEMO" or "DEMO2" to simulate QR scans</p>
                  </div>

                  {/* Camera Preview Placeholder */}
                  <div className="mt-8 max-w-sm mx-auto">
                    <div className="aspect-square bg-slate-700 rounded-2xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-4 border-2 border-primary/50 rounded-lg" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Camera className="w-12 h-12 text-slate-500" />
                      </div>
                      <p className="absolute bottom-4 text-sm text-slate-500">Camera feed appears here</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Scanning State */}
              {status === "scanning" && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-slate-800 rounded-3xl p-8 text-center"
                >
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-blue-500/20 mb-6">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Scanning...</h2>
                  <p className="text-slate-400">Processing QR code</p>
                </motion.div>
              )}

              {/* Found State */}
              {(status === "found" || status === "already_checked_in") && foundParticipant && (
                <motion.div
                  key="found"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-slate-800 rounded-3xl overflow-hidden"
                >
                  {/* Status Header */}
                  <div className={cn(
                    "p-4 text-center",
                    status === "already_checked_in" ? "bg-amber-500" : "bg-emerald-500"
                  )}>
                    <div className="flex items-center justify-center gap-2">
                      {status === "already_checked_in" ? (
                        <>
                          <AlertTriangle className="w-6 h-6" />
                          <span className="text-lg font-bold">Already Checked In</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-6 h-6" />
                          <span className="text-lg font-bold">Participant Found</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Participant Info */}
                  <div className="p-8">
                    <div className="flex items-start gap-6">
                      {/* Avatar */}
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-4xl font-bold flex-shrink-0">
                        {foundParticipant.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>

                      {/* Details */}
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-1">{foundParticipant.name}</h2>
                        <p className="text-xl text-primary font-mono">#{foundParticipant.registrationNumber}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mt-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
                              <Ticket className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Ticket Type</p>
                              <p className="font-medium">{foundParticipant.ticketType}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
                              <User className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Role</p>
                              <p className="font-medium">{foundParticipant.role}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
                              <Mail className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">AMASI #</p>
                              <p className="font-medium">#{foundParticipant.amasiNumber}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
                              <Phone className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Phone</p>
                              <p className="font-medium">{foundParticipant.phone}</p>
                            </div>
                          </div>
                        </div>

                        {status === "already_checked_in" && foundParticipant.checkedInAt && (
                          <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/30">
                            <div className="flex items-center gap-2 text-amber-500">
                              <Clock className="w-5 h-5" />
                              <span>
                                Checked in at{" "}
                                {new Date(foundParticipant.checkedInAt).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-8">
                      {status === "found" ? (
                        <>
                          <Button
                            onClick={confirmCheckin}
                            className="flex-1 h-16 text-xl gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
                          >
                            <Zap className="w-6 h-6" />
                            Check In {autoPrint && "& Print Badge"}
                          </Button>
                          <Button
                            onClick={resetKiosk}
                            variant="outline"
                            className="h-16 px-6 border-slate-600 text-slate-300"
                          >
                            <RotateCcw className="w-5 h-5" />
                          </Button>
                        </>
                      ) : (
                        <>
                          {!foundParticipant.badgePrinted && (
                            <Button
                              onClick={printBadge}
                              className="flex-1 h-16 text-xl gap-3 bg-blue-500 hover:bg-blue-600"
                            >
                              <Printer className="w-6 h-6" />
                              Reprint Badge
                            </Button>
                          )}
                          <Button
                            onClick={resetKiosk}
                            variant="outline"
                            className="flex-1 h-16 text-xl gap-3 border-slate-600 text-slate-300"
                          >
                            <RotateCcw className="w-5 h-5" />
                            Next Attendee
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Not Found State */}
              {status === "not_found" && (
                <motion.div
                  key="not_found"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-slate-800 rounded-3xl p-8 text-center"
                >
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-red-500/20 mb-6">
                    <XCircle className="w-16 h-16 text-red-500" />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Not Found</h2>
                  <p className="text-slate-400 mb-8">No registration found for this QR code or search query</p>
                  <Button onClick={resetKiosk} className="gap-2">
                    <RotateCcw className="w-5 h-5" />
                    Try Again
                  </Button>
                </motion.div>
              )}

              {/* Success State */}
              {status === "success" && foundParticipant && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500 rounded-3xl p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white/20 mb-6"
                  >
                    <CheckCircle2 className="w-16 h-16" />
                  </motion.div>
                  <h2 className="text-4xl font-bold mb-2">Checked In!</h2>
                  <p className="text-xl text-emerald-100">{foundParticipant.name}</p>
                  <p className="text-emerald-200 mt-2">
                    {autoPrint ? "Printing badge..." : "Welcome to AMASICON 2026!"}
                  </p>
                </motion.div>
              )}

              {/* Printing State */}
              {status === "printing" && (
                <motion.div
                  key="printing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-blue-500 rounded-3xl p-8 text-center"
                >
                  <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white/20 mb-6">
                    <Printer className="w-16 h-16 animate-pulse" />
                  </div>
                  <h2 className="text-4xl font-bold mb-2">Printing Badge...</h2>
                  <p className="text-blue-100">Please wait for badge to print</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar - Recent Check-ins */}
          <div className="space-y-6">
            {/* Auto-print Toggle */}
            <div className="bg-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Printer className="w-5 h-5 text-slate-400" />
                  <span className="font-medium">Auto-print Badge</span>
                </div>
                <button
                  onClick={() => setAutoPrint(!autoPrint)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    autoPrint ? "bg-primary" : "bg-slate-600"
                  )}
                >
                  <motion.div
                    animate={{ x: autoPrint ? 24 : 2 }}
                    className="w-5 h-5 rounded-full bg-white absolute top-0.5"
                  />
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                When enabled, badge prints automatically after check-in
              </p>
            </div>

            {/* Recent Check-ins */}
            <div className="bg-slate-800 rounded-2xl p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                Recent Check-ins
              </h3>
              {recentCheckins.length > 0 ? (
                <div className="space-y-3">
                  {recentCheckins.map((participant, index) => (
                    <motion.div
                      key={`${participant.id}-${index}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/50 to-teal-500/50 flex items-center justify-center text-sm font-bold">
                        {participant.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{participant.name}</p>
                        <p className="text-xs text-slate-500">
                          {participant.checkedInAt && new Date(participant.checkedInAt).toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 text-center py-8">
                  No recent check-ins
                </p>
              )}
            </div>

            {/* Member Portal Info */}
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <QrCode className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-primary">Member Self-Service</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    Members can access their QR badge at <span className="text-primary">my.amasi.org</span> - reduces 80% manual work!
                  </p>
                </div>
              </div>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="bg-slate-800 rounded-2xl p-4">
              <h3 className="font-semibold mb-3">Keyboard Shortcuts</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Confirm Check-in</span>
                  <kbd className="px-2 py-1 bg-slate-700 rounded text-xs">Enter</kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Cancel / Reset</span>
                  <kbd className="px-2 py-1 bg-slate-700 rounded text-xs">Esc</kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Fullscreen</span>
                  <kbd className="px-2 py-1 bg-slate-700 rounded text-xs">F11</kbd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
