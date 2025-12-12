"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  QrCode,
  Download,
  Share2,
  Maximize2,
  Sun,
  Moon,
  ChevronDown,
  CheckCircle2,
  Calendar,
  MapPin,
  Ticket,
  User,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

// Sample member data
const memberData = {
  id: "16131",
  name: "Dr. Surabhi Matta",
  amasiNumber: "16131",
  email: "drsurabhimatta@gmail.com",
  phone: "8120572275",
  memberSince: "2020",
  profilePhoto: null,
};

// Registered events with badges
const registeredEvents = [
  {
    id: "amasicon2026",
    name: "AMASICON 2026",
    type: "Conference",
    date: "2026-02-15",
    venue: "Science City Auditorium",
    city: "Kolkata",
    registrationNumber: "AMASICON26-1001",
    ticketType: "Full Access",
    badgeReady: true,
    qrData: "AMASI:AMASICON2026:16131:1001",
  },
  {
    id: "fmas121",
    name: "121 FMAS Skill Course",
    type: "Skill Course",
    date: "2026-03-10",
    venue: "KIMS Hospital",
    city: "Hyderabad",
    registrationNumber: "121A1042",
    ticketType: "Surgeon",
    badgeReady: true,
    qrData: "AMASI:121FMAS:16131:1042",
  },
];

export default function MemberBadgePage() {
  const [selectedEvent, setSelectedEvent] = useState(registeredEvents[0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDarkQR, setIsDarkQR] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);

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

  // Listen for fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Increase brightness for better scanning
  const maxBrightness = () => {
    setBrightness(100);
    // In real app, would use screen brightness API if available
  };

  return (
    <div className={cn(
      "min-h-screen pb-20 lg:pb-6 transition-colors",
      isFullscreen && "bg-white flex items-center justify-center"
    )}>
      {!isFullscreen ? (
        <>
          {/* Header */}
          <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-20">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Badge</h1>
              <p className="text-sm text-slate-500">Show this QR at the counter for quick check-in</p>
            </div>
          </header>

          <div className="px-4 lg:px-6 py-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              {/* Event Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-teal-500/10 flex flex-col items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {new Date(selectedEvent.date).getDate()}
                      </span>
                      <span className="text-xs text-primary uppercase">
                        {new Date(selectedEvent.date).toLocaleDateString("en-US", { month: "short" })}
                      </span>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-slate-900 dark:text-white">{selectedEvent.name}</p>
                      <p className="text-sm text-slate-500">{selectedEvent.city}</p>
                    </div>
                  </div>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-slate-400 transition-transform",
                    isDropdownOpen && "rotate-180"
                  )} />
                </button>

                {/* Dropdown */}
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl z-10 overflow-hidden"
                  >
                    {registeredEvents.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => {
                          setSelectedEvent(event);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
                          selectedEvent.id === event.id && "bg-primary/5"
                        )}
                      >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-teal-500/10 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-medium text-slate-900 dark:text-white">{event.name}</p>
                          <p className="text-sm text-slate-500">{event.city} • {new Date(event.date).toLocaleDateString()}</p>
                        </div>
                        {selectedEvent.id === event.id && (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Badge Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                {/* Badge Header */}
                <div className="bg-gradient-to-r from-primary to-teal-500 p-6 text-center text-white">
                  <p className="text-sm font-medium text-white/80 uppercase tracking-wider">{selectedEvent.type}</p>
                  <h2 className="text-2xl font-bold mt-1">{selectedEvent.name}</h2>
                  <p className="text-white/80 mt-1">{selectedEvent.venue}, {selectedEvent.city}</p>
                </div>

                {/* QR Code Section */}
                <div className="p-8 flex flex-col items-center">
                  {/* QR Code */}
                  <div className={cn(
                    "p-6 rounded-3xl transition-colors",
                    isDarkQR ? "bg-slate-900" : "bg-white border-2 border-slate-100"
                  )}>
                    <QRCodeSVG
                      value={selectedEvent.qrData}
                      size={220}
                      level="H"
                      includeMargin
                      fgColor={isDarkQR ? "#ffffff" : "#0F766E"}
                      bgColor={isDarkQR ? "#0f172a" : "#ffffff"}
                    />
                  </div>

                  {/* Registration Info */}
                  <div className="mt-6 text-center">
                    <p className="text-slate-500 text-sm">Registration Number</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-1">
                      {selectedEvent.registrationNumber}
                    </p>
                  </div>

                  {/* Member Details */}
                  <div className="mt-6 w-full max-w-sm">
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-xs text-slate-500">Name</p>
                          <p className="font-semibold text-slate-900 dark:text-white">{memberData.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Ticket className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-xs text-slate-500">Ticket Type</p>
                          <p className="font-semibold text-slate-900 dark:text-white">{selectedEvent.ticketType}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-xs text-slate-500">AMASI Number</p>
                          <p className="font-semibold text-slate-900 dark:text-white">#{memberData.amasiNumber}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* QR Options */}
                  <div className="flex items-center gap-3 mt-6">
                    <button
                      onClick={() => setIsDarkQR(!isDarkQR)}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      {isDarkQR ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      {isDarkQR ? "Light Mode" : "Dark Mode"}
                    </button>
                    <button
                      onClick={toggleFullscreen}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                      Fullscreen
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-14 gap-3 rounded-xl"
                >
                  <Download className="w-5 h-5" />
                  Download Badge
                </Button>
                <Button
                  className="h-14 gap-3 rounded-xl bg-gradient-to-r from-primary to-teal-500"
                >
                  <Share2 className="w-5 h-5" />
                  Share Badge
                </Button>
              </div>

              {/* Tips */}
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-5 border border-amber-200 dark:border-amber-800">
                <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-2">Tips for Quick Check-in</h3>
                <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                  <li>• Increase screen brightness for better scanning</li>
                  <li>• Use fullscreen mode to display QR clearly</li>
                  <li>• Hold your phone steady at the scanner</li>
                  <li>• Download badge PDF as backup</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </>
      ) : (
        /* Fullscreen QR View */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center p-8"
        >
          <p className="text-slate-500 mb-4">{selectedEvent.name}</p>
          <div className={cn(
            "inline-block p-8 rounded-3xl",
            isDarkQR ? "bg-slate-900" : "bg-white"
          )}>
            <QRCodeSVG
              value={selectedEvent.qrData}
              size={300}
              level="H"
              includeMargin
              fgColor={isDarkQR ? "#ffffff" : "#0F766E"}
              bgColor={isDarkQR ? "#0f172a" : "#ffffff"}
            />
          </div>
          <p className="text-3xl font-bold font-mono mt-6 text-slate-900">{selectedEvent.registrationNumber}</p>
          <p className="text-slate-600 mt-2">{memberData.name}</p>
          <button
            onClick={toggleFullscreen}
            className="mt-8 px-6 py-3 bg-slate-100 rounded-full text-slate-700 font-medium hover:bg-slate-200"
          >
            Exit Fullscreen
          </button>
        </motion.div>
      )}
    </div>
  );
}
