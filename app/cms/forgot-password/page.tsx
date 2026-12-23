"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, MailCheck } from "lucide-react";
import CmsAuthShell from "@/components/cms/CmsAuthShell";
import OtpBoxes from "@/components/cms/OtpBoxes";

type Step = "email" | "code" | "reset" | "done";

export default function CmsForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("studio@ruledlines.mw");
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);

  const handleSendCode = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid studio email address.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setStep("code");
  };

  const handleVerifyCode = (e: FormEvent) => {
    e.preventDefault();
    if (code.join("").length < 6) {
      setError("Please enter all 6 digits sent to your email.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setStep("reset");
  };

  const handleResetPassword = (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      setShakeKey((k) => k + 1);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setStep("done");
  };

  return (
    <CmsAuthShell>
      <div className="mx-auto w-full max-w-sm">
        <Link
          href="/cms/login"
          className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-[#66645E] hover:text-[#0A0A0A] mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Login
        </Link>

        {step === "email" && (
          <>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Forgot password?
            </h1>
            <p className="mt-2 font-body text-sm text-[#66645E] leading-relaxed">
              Enter your Ruled Lines Studio email and we’ll send a 6-digit
              confirmation code.
            </p>

            <form
              key={shakeKey}
              onSubmit={handleSendCode}
              noValidate
              className={`mt-7 space-y-4 ${error ? "animate-shake" : ""}`}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="studio@ruledlines.mw"
                aria-label="Studio Email"
                className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                  error
                    ? "border-[#FF4D00]"
                    : "border-[#0A0A0A] focus:border-[#FF4D00]"
                }`}
              />
              {error && (
                <p className="text-xs font-medium text-[#FF4D00]">{error}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                Send 6-Digit Code
              </button>
            </form>
          </>
        )}

        {step === "code" && (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4D00]/10 text-[#FF4D00] mb-4">
              <MailCheck className="h-5 w-5" />
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Check your email
            </h1>
            <p className="mt-2 font-body text-sm text-[#66645E] leading-relaxed">
              Enter the 6-digit confirmation code sent to{" "}
              <strong className="text-[#0A0A0A]">{email}</strong>.
            </p>

            <form
              key={shakeKey}
              onSubmit={handleVerifyCode}
              noValidate
              className={`mt-7 space-y-5 ${error ? "animate-shake" : ""}`}
            >
              <OtpBoxes
                value={code}
                onChange={(next) => {
                  setCode(next);
                  if (error) setError("");
                }}
                hasError={Boolean(error)}
              />
              {error && (
                <p className="text-xs font-medium text-[#FF4D00]">{error}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                Confirm Code
              </button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setCode(["", "", "", "", "", ""])}
                  className="font-body text-xs font-medium text-[#66645E] hover:text-[#FF4D00]"
                >
                  Didn’t receive it? Resend code
                </button>
              </div>
            </form>
          </>
        )}

        {step === "reset" && (
          <>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Set new password
            </h1>
            <p className="mt-2 font-body text-sm text-[#66645E]">
              Choose a strong password for your studio account.
            </p>

            <form
              key={shakeKey}
              onSubmit={handleResetPassword}
              noValidate
              className={`mt-7 space-y-4 ${error ? "animate-shake" : ""}`}
            >
              <input
                type="password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="New password (min 8 chars)"
                className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                  error
                    ? "border-[#FF4D00]"
                    : "border-[#0A0A0A] focus:border-[#FF4D00]"
                }`}
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Confirm new password"
                className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                  error
                    ? "border-[#FF4D00]"
                    : "border-[#0A0A0A] focus:border-[#FF4D00]"
                }`}
              />
              {error && (
                <p className="text-xs font-medium text-[#FF4D00]">{error}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                Update Password
              </button>
            </form>
          </>
        )}

        {step === "done" && (
          <div className="py-4">
            <CheckCircle2 className="h-10 w-10 text-[#FF4D00] mb-4" />
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Password updated
            </h1>
            <p className="mt-2 font-body text-sm text-[#66645E]">
              Your CMS credentials have been reset. You can now sign in.
            </p>
            <Link
              href="/cms/login"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#0A0A0A] py-3.5 font-body text-xs font-semibold text-white hover:bg-[#FF4D00] transition-colors"
            >
              Return to Login
            </Link>
          </div>
        )}
      </div>
    </CmsAuthShell>
  );
}
