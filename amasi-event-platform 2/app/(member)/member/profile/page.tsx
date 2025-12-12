"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
  CheckCircle2,
  Shield,
  Calendar,
  CreditCard,
  Building,
  AlertCircle,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
const initialMemberData = {
  name: "Dr. Surabhi Matta",
  amasiNumber: "16131",
  email: "drsurabhimatta@gmail.com",
  phone: "8120572275",
  alternatePhone: "",
  memberSince: "2020-03-15",
  membershipType: "Life Member",
  specialty: "General Surgery",
  organization: "Beas Hospital",
  designation: "Senior Surgeon",
  address: {
    line1: "D 6/3",
    line2: "Beas Hospital",
    locality: "Beas",
    city: "Amritsar",
    state: "Punjab",
    pincode: "143201",
  },
  verified: {
    email: true,
    phone: true,
  },
};

// Edit Section Component
function EditableSection({
  title,
  icon: Icon,
  children,
  isEditing,
  onEdit,
  onSave,
  onCancel,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
    >
      <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
        </div>
        {!isEditing ? (
          <Button variant="ghost" size="sm" onClick={onEdit} className="gap-2">
            <Edit2 className="w-4 h-4" />
            Edit
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <X className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={onSave} className="gap-2 bg-primary">
              <Save className="w-4 h-4" />
              Save
            </Button>
          </div>
        )}
      </div>
      <div className="p-5">{children}</div>
    </motion.div>
  );
}

// Field Display/Edit Component
function Field({
  label,
  value,
  isEditing,
  type = "text",
  onChange,
  verified,
  placeholder,
}: {
  label: string;
  value: string;
  isEditing: boolean;
  type?: string;
  onChange?: (value: string) => void;
  verified?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm text-slate-500 block mb-1">{label}</label>
      {isEditing ? (
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="h-11"
        />
      ) : (
        <div className="flex items-center gap-2">
          <p className="font-medium text-slate-900 dark:text-white">{value || "-"}</p>
          {verified && (
            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function MemberProfilePage() {
  const [member, setMember] = useState(initialMemberData);
  const [editSection, setEditSection] = useState<string | null>(null);
  const [tempData, setTempData] = useState(member);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const startEdit = (section: string) => {
    setTempData(member);
    setEditSection(section);
  };

  const cancelEdit = () => {
    setTempData(member);
    setEditSection(null);
  };

  const saveEdit = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMember(tempData);
    setEditSection(null);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="pb-20 lg:pb-6">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Profile</h1>
          <p className="text-sm text-slate-500">Manage your account details and preferences</p>
        </div>
      </header>

      {/* Success Toast */}
      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          Changes saved successfully!
        </motion.div>
      )}

      <div className="px-4 lg:px-6 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto space-y-6"
        >
          {/* Profile Header Card */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-primary to-teal-500 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
                  {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-primary shadow-lg">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{member.name}</h2>
                <p className="text-white/80">AMASI #{member.amasiNumber}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{member.membershipType}</span>
                  <span className="text-sm text-white/80">Since {new Date(member.memberSince).getFullYear()}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <EditableSection
            title="Contact Information"
            icon={Mail}
            isEditing={editSection === "contact"}
            onEdit={() => startEdit("contact")}
            onSave={saveEdit}
            onCancel={cancelEdit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Email Address"
                value={tempData.email}
                isEditing={editSection === "contact"}
                type="email"
                onChange={(v) => setTempData({ ...tempData, email: v })}
                verified={member.verified.email}
              />
              <Field
                label="Mobile Number"
                value={tempData.phone}
                isEditing={editSection === "contact"}
                type="tel"
                onChange={(v) => setTempData({ ...tempData, phone: v })}
                verified={member.verified.phone}
              />
              <Field
                label="Alternate Phone"
                value={tempData.alternatePhone}
                isEditing={editSection === "contact"}
                type="tel"
                onChange={(v) => setTempData({ ...tempData, alternatePhone: v })}
                placeholder="Optional"
              />
            </div>
            {editSection === "contact" && (
              <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 dark:text-amber-400">
                  Changing your email or phone will require OTP verification.
                </p>
              </div>
            )}
          </EditableSection>

          {/* Professional Information */}
          <EditableSection
            title="Professional Information"
            icon={Building}
            isEditing={editSection === "professional"}
            onEdit={() => startEdit("professional")}
            onSave={saveEdit}
            onCancel={cancelEdit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Specialty"
                value={tempData.specialty}
                isEditing={editSection === "professional"}
                onChange={(v) => setTempData({ ...tempData, specialty: v })}
              />
              <Field
                label="Designation"
                value={tempData.designation}
                isEditing={editSection === "professional"}
                onChange={(v) => setTempData({ ...tempData, designation: v })}
              />
              <div className="md:col-span-2">
                <Field
                  label="Organization / Hospital"
                  value={tempData.organization}
                  isEditing={editSection === "professional"}
                  onChange={(v) => setTempData({ ...tempData, organization: v })}
                />
              </div>
            </div>
          </EditableSection>

          {/* Delivery Address */}
          <EditableSection
            title="Delivery Address"
            icon={MapPin}
            isEditing={editSection === "address"}
            onEdit={() => startEdit("address")}
            onSave={saveEdit}
            onCancel={cancelEdit}
          >
            {editSection === "address" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-500 block mb-1">Flat / Door / Block No</label>
                  <Input
                    value={tempData.address.line1}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, line1: e.target.value },
                      })
                    }
                    className="h-11"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-slate-500 block mb-1">Building / Street / Area</label>
                  <Input
                    value={tempData.address.line2}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, line2: e.target.value },
                      })
                    }
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-500 block mb-1">Locality</label>
                  <Input
                    value={tempData.address.locality}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, locality: e.target.value },
                      })
                    }
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-500 block mb-1">City</label>
                  <Input
                    value={tempData.address.city}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, city: e.target.value },
                      })
                    }
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-500 block mb-1">State</label>
                  <Input
                    value={tempData.address.state}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, state: e.target.value },
                      })
                    }
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-500 block mb-1">PIN Code</label>
                  <Input
                    value={tempData.address.pincode}
                    onChange={(e) =>
                      setTempData({
                        ...tempData,
                        address: { ...tempData.address, pincode: e.target.value },
                      })
                    }
                    className="h-11"
                    maxLength={6}
                  />
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                <p className="font-medium text-slate-900 dark:text-white">{member.address.line1}</p>
                <p className="text-slate-600 dark:text-slate-400">{member.address.line2}</p>
                <p className="text-slate-600 dark:text-slate-400">{member.address.locality}</p>
                <p className="text-slate-600 dark:text-slate-400">
                  {member.address.city}, {member.address.state} - {member.address.pincode}
                </p>
              </div>
            )}
            <p className="text-sm text-slate-500 mt-3">
              This address will be used for certificate dispatch and communication.
            </p>
          </EditableSection>

          {/* Membership Details - Read Only */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="flex items-center gap-3 p-5 border-b border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Membership Details</h3>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-slate-500">AMASI Number</p>
                  <p className="font-bold text-xl text-primary">#{member.amasiNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Membership Type</p>
                  <p className="font-medium text-slate-900 dark:text-white">{member.membershipType}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Member Since</p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {new Date(member.memberSince).toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="flex items-center gap-3 p-5 border-b border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Security</h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Email Verification</p>
                    <p className="text-sm text-slate-500">{member.email}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-sm text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Phone Verification</p>
                    <p className="text-sm text-slate-500">+91 {member.phone}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-sm text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
