"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Download,
  ExternalLink,
  Linkedin,
  Share2,
  Eye,
  CheckCircle2,
  Calendar,
  FileText,
  QrCode,
  Copy,
  Check,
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

// Sample certificates
const certificates = [
  {
    id: "fmas-119",
    type: "FMAS Certificate",
    name: "Fellowship in Minimal Access Surgery",
    course: "119 FMAS Chandigarh",
    issueDate: "2025-12-01",
    certificateNumber: "FMAS/2025/119/001",
    status: "ready",
    verifyUrl: "https://amasi.org/verify/FMAS2025119001",
    downloadUrl: "/certificates/fmas-119.pdf",
    thumbnail: null,
  },
  {
    id: "amasicon-2024",
    type: "Participation Certificate",
    name: "AMASICON 2024 Participation",
    course: "AMASICON 2024 - Jaipur",
    issueDate: "2024-03-15",
    certificateNumber: "AMASICON/2024/P/1234",
    status: "ready",
    verifyUrl: "https://amasi.org/verify/AMASICON2024P1234",
    downloadUrl: "/certificates/amasicon-2024.pdf",
    thumbnail: null,
  },
  {
    id: "workshop-lap",
    type: "Workshop Certificate",
    name: "Advanced Laparoscopic Skills Workshop",
    course: "Lap Skills Workshop - Mumbai",
    issueDate: "2024-01-20",
    certificateNumber: "WS/2024/LAP/042",
    status: "ready",
    verifyUrl: "https://amasi.org/verify/WS2024LAP042",
    downloadUrl: "/certificates/workshop-lap.pdf",
    thumbnail: null,
  },
];

// Certificate Card
function CertificateCard({ cert }: { cert: (typeof certificates)[0] }) {
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const copyVerifyLink = () => {
    navigator.clipboard.writeText(cert.verifyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToLinkedIn = () => {
    const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(cert.name)}&organizationName=AMASI&issueYear=${new Date(cert.issueDate).getFullYear()}&issueMonth=${new Date(cert.issueDate).getMonth() + 1}&certUrl=${encodeURIComponent(cert.verifyUrl)}&certId=${encodeURIComponent(cert.certificateNumber)}`;
    window.open(linkedInUrl, "_blank");
  };

  const typeColors: Record<string, string> = {
    "FMAS Certificate": "from-primary to-teal-500",
    "Participation Certificate": "from-blue-500 to-indigo-500",
    "Workshop Certificate": "from-purple-500 to-pink-500",
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
    >
      {/* Certificate Preview Header */}
      <div className={cn(
        "h-32 bg-gradient-to-br relative",
        typeColors[cert.type] || "from-primary to-teal-500"
      )}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <Award className="w-10 h-10 mx-auto mb-2 opacity-80" />
            <p className="text-sm font-medium opacity-90">{cert.type}</p>
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white">
            Ready to Download
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{cert.name}</h3>
        <p className="text-sm text-slate-500 mt-1">{cert.course}</p>

        {/* Details */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-slate-600 dark:text-slate-400">
              {new Date(cert.issueDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4 text-slate-400" />
            <span className="text-slate-600 dark:text-slate-400 font-mono text-xs">
              {cert.certificateNumber}
            </span>
          </div>
        </div>

        {/* Verify Link */}
        <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <QrCode className="w-4 h-4 text-primary" />
              <span className="text-slate-600 dark:text-slate-400">Verification Link</span>
            </div>
            <button
              onClick={copyVerifyLink}
              className="flex items-center gap-1 text-primary hover:underline text-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-slate-500 truncate mt-1">{cert.verifyUrl}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-5">
          <Button className="flex-1 gap-2 bg-gradient-to-r from-primary to-teal-500">
            <Download className="w-4 h-4" />
            Download
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => window.open(cert.verifyUrl, "_blank")}
          >
            <Eye className="w-4 h-4" />
            View
          </Button>
          <div className="relative">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowShareMenu(!showShareMenu)}
            >
              <Share2 className="w-4 h-4" />
            </Button>
            
            {/* Share Dropdown */}
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full right-0 mb-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-2 min-w-[180px]"
              >
                <button
                  onClick={shareToLinkedIn}
                  className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                  <span>Add to LinkedIn</span>
                </button>
                <button
                  onClick={copyVerifyLink}
                  className="flex items-center gap-3 w-full px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-slate-500" />
                  <span>Copy Link</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MemberCertificatesPage() {
  const [filter, setFilter] = useState("all");

  const filteredCertificates = certificates.filter((cert) => {
    if (filter === "all") return true;
    return cert.type.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div className="pb-20 lg:pb-6">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Certificates</h1>
          <p className="text-sm text-slate-500">Download, verify, and share your achievements</p>
        </div>
      </header>

      <div className="px-4 lg:px-6 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-6"
        >
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{certificates.length}</p>
              <p className="text-xs text-slate-500">Total</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {certificates.filter((c) => c.status === "ready").length}
              </p>
              <p className="text-xs text-slate-500">Ready</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-2">
                <Download className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
              <p className="text-xs text-slate-500">Downloads</p>
            </motion.div>
          </div>

          {/* Filter Tabs */}
          <motion.div variants={itemVariants} className="flex gap-2 overflow-x-auto pb-2">
            {["all", "FMAS", "Participation", "Workshop"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  filter === type
                    ? "bg-primary text-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary"
                )}
              >
                {type === "all" ? "All Certificates" : type}
              </button>
            ))}
          </motion.div>

          {/* Download All Button */}
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full h-14 gap-3 rounded-xl border-dashed border-2"
            >
              <Download className="w-5 h-5" />
              Download All Certificates (ZIP)
            </Button>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCertificates.map((cert) => (
              <CertificateCard key={cert.id} cert={cert} />
            ))}
          </div>

          {/* LinkedIn Integration Info */}
          <motion.div
            variants={itemVariants}
            className="bg-[#0A66C2]/5 rounded-2xl p-5 border border-[#0A66C2]/20"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A66C2]/10 flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-6 h-6 text-[#0A66C2]" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Add to LinkedIn</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Share your AMASI certifications on LinkedIn to showcase your achievements. 
                  Click the share button on any certificate and select "Add to LinkedIn".
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
