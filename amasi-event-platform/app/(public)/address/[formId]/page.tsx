"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  User, 
  Phone, 
  Mail,
  Building2,
  Hash,
  Calendar,
  Award,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Send,
  FileCheck,
  PartyPopper
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Types
interface ConvocationRecord {
  id: string;
  convocationNumber: string;
  amasiNumber: string;
  name: string;
  email: string;
  mobile: string;
  category: string;
  skillCoursePlace: string;
  flatDoorBlock?: string;
  areaLocality?: string;
  roadStreetLane?: string;
  cityDistrict?: string;
  state?: string;
  pincode?: string;
  addressCorrect?: string;
  availableForConvocation?: string;
  dispatchStatus?: string;
}

interface FormData {
  nameOnCertificate: string;
  flatDoorBlock: string;
  areaLocality: string;
  roadStreetLane: string;
  cityDistrict: string;
  state: string;
  pincode: string;
  phone: string;
  attendingConvocation: boolean;
  confirmDetails: boolean;
  confirmDispatch: boolean;
}

// Indian states for dropdown
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

// Step indicator component
function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
              i + 1 === currentStep
                ? "bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/30"
                : i + 1 < currentStep
                ? "bg-green-500 text-white"
                : "bg-muted text-muted-foreground"
            )}
          >
            {i + 1 < currentStep ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
          </div>
          {i < totalSteps - 1 && (
            <div
              className={cn(
                "w-12 h-1 mx-1 rounded-full transition-all duration-300",
                i + 1 < currentStep ? "bg-green-500" : "bg-muted"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// Info card for displaying record details
function InfoCard({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium text-sm truncate">{value || "—"}</p>
      </div>
    </div>
  );
}

export default function AddressCollectionForm() {
  const params = useParams();
  const searchParams = useSearchParams();
  const formId = params.formId as string;
  const prefilledId = searchParams.get("id");

  // State
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [record, setRecord] = useState<ConvocationRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    nameOnCertificate: "",
    flatDoorBlock: "",
    areaLocality: "",
    roadStreetLane: "",
    cityDistrict: "",
    state: "",
    pincode: "",
    phone: "",
    attendingConvocation: false,
    confirmDetails: false,
    confirmDispatch: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // Auto-lookup if prefilled ID is provided
  useEffect(() => {
    if (prefilledId) {
      handleLookup(prefilledId);
    }
  }, [prefilledId]);

  // Lookup record by email, AMASI number, or convocation number
  const handleLookup = async (query?: string) => {
    const searchValue = query || searchQuery.trim();
    if (!searchValue) {
      setSearchError("Please enter your Email, AMASI Number, or Convocation Number");
      return;
    }

    setIsSearching(true);
    setSearchError("");

    try {
      const response = await fetch(`/api/convocation/lookup?q=${encodeURIComponent(searchValue)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Record not found");
      }

      setRecord(data.record);
      
      // Pre-fill form with existing data
      setFormData({
        nameOnCertificate: data.record.name || "",
        flatDoorBlock: data.record.flatDoorBlock || "",
        areaLocality: data.record.areaLocality || "",
        roadStreetLane: data.record.roadStreetLane || "",
        cityDistrict: data.record.cityDistrict || "",
        state: data.record.state || "",
        pincode: data.record.pincode || "",
        phone: data.record.mobile || "",
        attendingConvocation: data.record.availableForConvocation === "Yes",
        confirmDetails: false,
        confirmDispatch: false,
      });

      setStep(2);
    } catch (error: any) {
      setSearchError(error.message || "Unable to find your record. Please check your details and try again.");
    } finally {
      setIsSearching(false);
    }
  };

  // Validate form fields
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.nameOnCertificate.trim()) {
      newErrors.nameOnCertificate = "Name is required";
    }

    if (!formData.attendingConvocation) {
      // Only validate address if not attending convocation
      if (!formData.flatDoorBlock.trim()) {
        newErrors.flatDoorBlock = "Address line 1 is required";
      }
      if (!formData.areaLocality.trim()) {
        newErrors.areaLocality = "Area/Locality is required";
      }
      if (!formData.cityDistrict.trim()) {
        newErrors.cityDistrict = "City is required";
      }
      if (!formData.state.trim()) {
        newErrors.state = "State is required";
      }
      if (!formData.pincode.trim()) {
        newErrors.pincode = "PIN code is required";
      } else if (!/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = "PIN code must be 6 digits";
      }
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
        newErrors.phone = "Please enter a valid 10-digit phone number";
      }
    }

    if (!formData.confirmDetails) {
      newErrors.confirmDetails = "Please confirm that your details are correct";
    }

    if (!formData.attendingConvocation && !formData.confirmDispatch) {
      newErrors.confirmDispatch = "Please acknowledge the dispatch terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async () => {
    if (!validateForm() || !record) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/convocation/address-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          record_id: record.id,
          convocation_number: record.convocationNumber,
          name_on_certificate: formData.nameOnCertificate,
          flat_door_block: formData.flatDoorBlock,
          area_locality: formData.areaLocality,
          road_street: formData.roadStreetLane,
          city: formData.cityDistrict,
          state: formData.state,
          pincode: formData.pincode,
          phone: formData.phone.replace(/\D/g, ""),
          attending: formData.attendingConvocation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit form");
      }

      setSubmitSuccess(true);
      setStep(4);
    } catch (error: any) {
      setSubmitError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update form field
  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Get form title based on formId
  const getFormTitle = () => {
    if (formId.includes("2026")) return "Convocation 2026";
    if (formId.includes("2025")) return "Convocation 2025";
    return "Certificate Address Collection";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo variant="full" className="h-10" />
          <Badge variant="premium" className="hidden sm:flex">
            {getFormTitle()}
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {/* Step 1: Search/Lookup */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="card-premium">
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl sm:text-3xl">FMAS Certificate</CardTitle>
                  <CardDescription className="text-base">
                    Address Collection Form — {getFormTitle()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
                      <p className="text-sm text-amber-800 dark:text-amber-200">
                        <strong>Important:</strong> Please submit your correct address to receive your FMAS certificate. 
                        The name you enter will be printed on your certificate.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="search" className="text-base">
                        Find Your Record
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Enter your Email, AMASI Number, or Convocation Number
                      </p>
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="search"
                          type="text"
                          placeholder="e.g., 16131 or email@example.com or 119AEC1001"
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setSearchError("");
                          }}
                          onKeyDown={(e) => e.key === "Enter" && handleLookup()}
                          className="pl-12 h-14 text-lg"
                          variant={searchError ? "error" : "default"}
                        />
                      </div>
                      {searchError && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-destructive flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {searchError}
                        </motion.p>
                      )}
                    </div>

                    <Button
                      onClick={() => handleLookup()}
                      disabled={isSearching}
                      size="lg"
                      className="w-full h-14 text-lg"
                      variant="premium"
                    >
                      {isSearching ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          Searching...
                        </>
                      ) : (
                        <>
                          Find My Record
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Verify Details */}
          {step === 2 && record && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StepIndicator currentStep={2} totalSteps={3} />
              
              <Card className="card-premium">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    Record Found
                  </CardTitle>
                  <CardDescription>
                    Please verify your details below
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Record Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <InfoCard
                      label="Convocation Number"
                      value={record.convocationNumber}
                      icon={Hash}
                    />
                    <InfoCard
                      label="AMASI Number"
                      value={record.amasiNumber}
                      icon={User}
                    />
                    <InfoCard
                      label="Name"
                      value={record.name}
                      icon={User}
                    />
                    <InfoCard
                      label="Category"
                      value={record.category}
                      icon={Award}
                    />
                    <InfoCard
                      label="Course"
                      value={record.skillCoursePlace}
                      icon={Building2}
                    />
                    <InfoCard
                      label="Email"
                      value={record.email}
                      icon={Mail}
                    />
                  </div>

                  <div className="border-t pt-6 space-y-4">
                    <h3 className="font-semibold text-lg">Convocation Attendance</h3>
                    <p className="text-sm text-muted-foreground">
                      Will you attend the Convocation at AMASICON Kolkata 2026 to collect your certificate in person?
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => updateField("attendingConvocation", true)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all duration-200",
                          formData.attendingConvocation
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                            : "border-muted hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5",
                            formData.attendingConvocation
                              ? "border-primary bg-primary"
                              : "border-muted-foreground"
                          )}>
                            {formData.attendingConvocation && (
                              <div className="w-2 h-2 rounded-full bg-white" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">Yes, I will attend</p>
                            <p className="text-sm text-muted-foreground">
                              I'll collect my certificate at the convocation
                            </p>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => updateField("attendingConvocation", false)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all duration-200",
                          !formData.attendingConvocation
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                            : "border-muted hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5",
                            !formData.attendingConvocation
                              ? "border-primary bg-primary"
                              : "border-muted-foreground"
                          )}>
                            {!formData.attendingConvocation && (
                              <div className="w-2 h-2 rounded-full bg-white" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">No, dispatch to my address</p>
                            <p className="text-sm text-muted-foreground">
                              Please courier my certificate
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setStep(1);
                        setRecord(null);
                      }}
                      className="flex-1"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      className="flex-1"
                      variant="premium"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Address Form */}
          {step === 3 && record && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StepIndicator currentStep={3} totalSteps={3} />
              
              <Card className="card-premium">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    {formData.attendingConvocation ? "Confirm Your Details" : "Delivery Address"}
                  </CardTitle>
                  <CardDescription>
                    {formData.attendingConvocation 
                      ? "Please verify your name for the certificate"
                      : "Enter your complete address for certificate delivery"
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Name on Certificate */}
                  <div className="space-y-2">
                    <Label htmlFor="name" required>
                      Name (as it should appear on certificate)
                    </Label>
                    <Input
                      id="name"
                      value={formData.nameOnCertificate}
                      onChange={(e) => updateField("nameOnCertificate", e.target.value)}
                      placeholder="Dr. Full Name"
                      className="h-12"
                      error={!!errors.nameOnCertificate}
                    />
                    {errors.nameOnCertificate && (
                      <p className="text-sm text-destructive">{errors.nameOnCertificate}</p>
                    )}
                    <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Please verify carefully — this will be printed on your certificate
                    </p>
                  </div>

                  {/* Address Fields (only if not attending) */}
                  {!formData.attendingConvocation && (
                    <div className="space-y-4 pt-2">
                      <div className="space-y-2">
                        <Label htmlFor="flatDoorBlock" required>
                          Flat/Door/Block No.
                        </Label>
                        <Input
                          id="flatDoorBlock"
                          value={formData.flatDoorBlock}
                          onChange={(e) => updateField("flatDoorBlock", e.target.value)}
                          placeholder="e.g., D 6/3, Flat 101"
                          error={!!errors.flatDoorBlock}
                        />
                        {errors.flatDoorBlock && (
                          <p className="text-sm text-destructive">{errors.flatDoorBlock}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="areaLocality" required>
                          Area/Locality
                        </Label>
                        <Input
                          id="areaLocality"
                          value={formData.areaLocality}
                          onChange={(e) => updateField("areaLocality", e.target.value)}
                          placeholder="e.g., Sector 15, Green Park"
                          error={!!errors.areaLocality}
                        />
                        {errors.areaLocality && (
                          <p className="text-sm text-destructive">{errors.areaLocality}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="roadStreetLane">
                          Road/Street/Lane
                        </Label>
                        <Input
                          id="roadStreetLane"
                          value={formData.roadStreetLane}
                          onChange={(e) => updateField("roadStreetLane", e.target.value)}
                          placeholder="e.g., Main Road, Hospital Lane"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="cityDistrict" required>
                            City/District
                          </Label>
                          <Input
                            id="cityDistrict"
                            value={formData.cityDistrict}
                            onChange={(e) => updateField("cityDistrict", e.target.value)}
                            placeholder="e.g., Mumbai"
                            error={!!errors.cityDistrict}
                          />
                          {errors.cityDistrict && (
                            <p className="text-sm text-destructive">{errors.cityDistrict}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="state" required>
                            State
                          </Label>
                          <select
                            id="state"
                            value={formData.state}
                            onChange={(e) => updateField("state", e.target.value)}
                            className={cn(
                              "w-full h-10 px-3 rounded-lg border bg-background text-sm",
                              "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
                              errors.state ? "border-destructive" : "border-input"
                            )}
                          >
                            <option value="">Select State</option>
                            {INDIAN_STATES.map((state) => (
                              <option key={state} value={state}>
                                {state}
                              </option>
                            ))}
                          </select>
                          {errors.state && (
                            <p className="text-sm text-destructive">{errors.state}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="pincode" required>
                            PIN Code
                          </Label>
                          <Input
                            id="pincode"
                            value={formData.pincode}
                            onChange={(e) => updateField("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))}
                            placeholder="e.g., 400001"
                            maxLength={6}
                            error={!!errors.pincode}
                          />
                          {errors.pincode && (
                            <p className="text-sm text-destructive">{errors.pincode}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone" required>
                            Phone (for courier)
                          </Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                            placeholder="e.g., 9876543210"
                            maxLength={10}
                            error={!!errors.phone}
                          />
                          {errors.phone && (
                            <p className="text-sm text-destructive">{errors.phone}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Confirmations */}
                  <div className="space-y-3 pt-4 border-t">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.confirmDetails}
                        onChange={(e) => updateField("confirmDetails", e.target.checked)}
                        className="mt-1 w-5 h-5 rounded border-2 border-muted-foreground text-primary focus:ring-primary"
                      />
                      <span className="text-sm">
                        I confirm that the above details are correct and understand that my certificate will be printed with the name provided.
                      </span>
                    </label>
                    {errors.confirmDetails && (
                      <p className="text-sm text-destructive ml-8">{errors.confirmDetails}</p>
                    )}

                    {!formData.attendingConvocation && (
                      <>
                        <label className="flex items-start gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={formData.confirmDispatch}
                            onChange={(e) => updateField("confirmDispatch", e.target.checked)}
                            className="mt-1 w-5 h-5 rounded border-2 border-muted-foreground text-primary focus:ring-primary"
                          />
                          <span className="text-sm">
                            I understand that my certificate will be dispatched to this address and cannot be re-dispatched if returned due to incorrect address.
                          </span>
                        </label>
                        {errors.confirmDispatch && (
                          <p className="text-sm text-destructive ml-8">{errors.confirmDispatch}</p>
                        )}
                      </>
                    )}
                  </div>

                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl"
                    >
                      <p className="text-sm text-destructive flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {submitError}
                      </p>
                    </motion.div>
                  )}

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1"
                      variant="premium"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === 4 && submitSuccess && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="card-premium text-center">
                <CardContent className="pt-12 pb-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5, delay: 0.2 }}
                    className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-6 shadow-lg shadow-green-500/30"
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h2 className="text-2xl font-bold mb-2">Submission Successful!</h2>
                    <p className="text-muted-foreground mb-6">
                      {formData.attendingConvocation
                        ? "Your details have been recorded. See you at the convocation!"
                        : "Your address has been saved. Your certificate will be dispatched soon."
                      }
                    </p>

                    {record && (
                      <div className="bg-muted/50 rounded-xl p-6 mb-6 text-left max-w-sm mx-auto">
                        <h3 className="font-semibold mb-3">Summary</h3>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-muted-foreground">Convocation #:</span> {record.convocationNumber}</p>
                          <p><span className="text-muted-foreground">Name:</span> {formData.nameOnCertificate}</p>
                          <p>
                            <span className="text-muted-foreground">Convocation:</span>{" "}
                            <Badge variant={formData.attendingConvocation ? "success" : "secondary"}>
                              {formData.attendingConvocation ? "Attending" : "Not Attending"}
                            </Badge>
                          </p>
                          {!formData.attendingConvocation && (
                            <p className="pt-2 border-t">
                              <span className="text-muted-foreground">Dispatch to:</span><br />
                              {formData.flatDoorBlock}, {formData.areaLocality}<br />
                              {formData.roadStreetLane && <>{formData.roadStreetLane}<br /></>}
                              {formData.cityDistrict}, {formData.state} - {formData.pincode}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button
                        variant="outline"
                        onClick={() => window.location.href = "/"}
                      >
                        Return Home
                      </Button>
                      <Button
                        variant="premium"
                        onClick={() => {
                          setStep(1);
                          setRecord(null);
                          setSubmitSuccess(false);
                          setSearchQuery("");
                          setFormData({
                            nameOnCertificate: "",
                            flatDoorBlock: "",
                            areaLocality: "",
                            roadStreetLane: "",
                            cityDistrict: "",
                            state: "",
                            pincode: "",
                            phone: "",
                            attendingConvocation: false,
                            confirmDetails: false,
                            confirmDispatch: false,
                          });
                        }}
                      >
                        Submit Another
                      </Button>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} AMASI. All rights reserved.</p>
        <p className="mt-1">
          Need help?{" "}
          <a href="mailto:certificates@amasi.org" className="text-primary hover:underline">
            certificates@amasi.org
          </a>
        </p>
      </footer>
    </div>
  );
}
