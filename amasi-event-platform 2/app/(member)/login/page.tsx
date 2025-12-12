"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Shield,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type LoginMethod = "phone" | "email";
type Step = "method" | "input" | "otp" | "success";

export default function MemberLoginPage() {
  const [method, setMethod] = useState<LoginMethod>("phone");
  const [step, setStep] = useState<Step>("method");
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Handle OTP input
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, "").slice(0, 6).split("");
      const newOtp = [...otp];
      digits.forEach((digit, i) => {
        if (index + i < 6) {
          newOtp[index + i] = digit;
        }
      });
      setOtp(newOtp);
      const nextIndex = Math.min(index + digits.length, 5);
      otpRefs.current[nextIndex]?.focus();
    } else {
      const newOtp = [...otp];
      newOtp[index] = value.replace(/\D/g, "");
      setOtp(newOtp);
      if (value && index < 5) {
        otpRefs.current[index + 1]?.focus();
      }
    }
    setError("");
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Send OTP
  const sendOtp = async () => {
    setIsLoading(true);
    setError("");
    
    // Validate input
    if (method === "phone" && !/^[6-9]\d{9}$/.test(identifier)) {
      setError("Please enter a valid 10-digit mobile number");
      setIsLoading(false);
      return;
    }
    if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep("otp");
    setCountdown(30);
  };

  // Verify OTP
  const verifyOtp = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      setError("Please enter the complete 6-digit OTP");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For demo, accept any 6-digit OTP
    if (otpValue === "123456" || otpValue.length === 6) {
      setStep("success");
      // Redirect after success animation
      setTimeout(() => {
        window.location.href = "/member";
      }, 2000);
    } else {
      setError("Invalid OTP. Please try again.");
    }
    setIsLoading(false);
  };

  // Resend OTP
  const resendOtp = () => {
    if (countdown > 0) return;
    setOtp(["", "", "", "", "", ""]);
    setCountdown(30);
    // Simulate resend
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-teal-500 shadow-2xl shadow-primary/30 mb-4">
              <span className="text-white font-bold text-2xl">A</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Welcome to AMASI</h1>
            <p className="text-slate-400 mt-1">Member Self-Service Portal</p>
          </div>

          {/* Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
            <AnimatePresence mode="wait">
              {/* Step 1: Choose Method */}
              {step === "method" && (
                <motion.div
                  key="method"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <h2 className="text-xl font-semibold text-white">Sign In</h2>
                    <p className="text-slate-400 text-sm mt-1">Choose how you'd like to receive your OTP</p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setMethod("phone");
                        setStep("input");
                      }}
                      className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 rounded-2xl transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-teal-500/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-teal-500/30 transition-all">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-white">Mobile Number</p>
                        <p className="text-sm text-slate-400">Get OTP on your registered mobile</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                    </button>

                    <button
                      onClick={() => {
                        setMethod("email");
                        setStep("input");
                      }}
                      className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 rounded-2xl transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-teal-500/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-teal-500/30 transition-all">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-white">Email Address</p>
                        <p className="text-sm text-slate-400">Get OTP on your registered email</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 justify-center text-sm text-slate-400">
                    <Shield className="w-4 h-4" />
                    <span>Secure passwordless login</span>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Enter Phone/Email */}
              {step === "input" && (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <button
                    onClick={() => setStep("method")}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm">Back</span>
                  </button>

                  <div className="text-center">
                    <div className={cn(
                      "inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4",
                      method === "phone" ? "bg-primary/20" : "bg-blue-500/20"
                    )}>
                      {method === "phone" ? (
                        <Phone className="w-7 h-7 text-primary" />
                      ) : (
                        <Mail className="w-7 h-7 text-blue-400" />
                      )}
                    </div>
                    <h2 className="text-xl font-semibold text-white">
                      Enter your {method === "phone" ? "mobile number" : "email"}
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                      We'll send a 6-digit OTP for verification
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      {method === "phone" && (
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                          +91
                        </span>
                      )}
                      <Input
                        type={method === "phone" ? "tel" : "email"}
                        placeholder={method === "phone" ? "Enter 10-digit mobile" : "Enter your email"}
                        value={identifier}
                        onChange={(e) => {
                          setIdentifier(e.target.value);
                          setError("");
                        }}
                        className={cn(
                          "h-14 text-lg bg-white/5 border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:border-primary focus:ring-primary",
                          method === "phone" && "pl-14"
                        )}
                        maxLength={method === "phone" ? 10 : undefined}
                      />
                    </div>

                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm text-center"
                      >
                        {error}
                      </motion.p>
                    )}

                    <Button
                      onClick={sendOtp}
                      disabled={isLoading || !identifier}
                      className="w-full h-14 text-lg font-medium bg-gradient-to-r from-primary to-teal-500 hover:from-primary/90 hover:to-teal-500/90 rounded-xl"
                    >
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Send OTP
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Enter OTP */}
              {step === "otp" && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <button
                    onClick={() => {
                      setStep("input");
                      setOtp(["", "", "", "", "", ""]);
                    }}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm">Back</span>
                  </button>

                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-green-500/20 mb-4">
                      <Shield className="w-7 h-7 text-green-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Verify OTP</h2>
                    <p className="text-slate-400 text-sm mt-1">
                      Enter the 6-digit code sent to
                    </p>
                    <p className="text-primary font-medium mt-1">
                      {method === "phone" ? `+91 ${identifier}` : identifier}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* OTP Input */}
                    <div className="flex justify-center gap-2">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          ref={(el) => { otpRefs.current[index] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(index, e)}
                          className={cn(
                            "w-12 h-14 text-center text-xl font-bold rounded-xl border-2 bg-white/5 text-white transition-all focus:outline-none",
                            digit
                              ? "border-primary"
                              : "border-white/20 focus:border-primary"
                          )}
                        />
                      ))}
                    </div>

                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-sm text-center"
                      >
                        {error}
                      </motion.p>
                    )}

                    <Button
                      onClick={verifyOtp}
                      disabled={isLoading || otp.join("").length !== 6}
                      className="w-full h-14 text-lg font-medium bg-gradient-to-r from-primary to-teal-500 hover:from-primary/90 hover:to-teal-500/90 rounded-xl"
                    >
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Verify & Sign In
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>

                    <div className="text-center">
                      <p className="text-slate-400 text-sm">
                        Didn't receive the code?{" "}
                        <button
                          onClick={resendOtp}
                          disabled={countdown > 0}
                          className={cn(
                            "font-medium",
                            countdown > 0
                              ? "text-slate-500 cursor-not-allowed"
                              : "text-primary hover:underline"
                          )}
                        >
                          {countdown > 0 ? `Resend in ${countdown}s` : "Resend OTP"}
                        </button>
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Success */}
              {step === "success" && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10 text-green-400" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">Welcome Back!</h2>
                  <p className="text-slate-400">Redirecting to your dashboard...</p>
                  <div className="mt-6">
                    <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <p className="text-center text-slate-500 text-sm mt-6">
            Need help?{" "}
            <a href="mailto:support@amasi.org" className="text-primary hover:underline">
              Contact Support
            </a>
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 text-slate-500 text-xs">
        <Sparkles className="w-3 h-3" />
        <span>Association of Minimal Access Surgeons of India</span>
      </div>
    </div>
  );
}
