"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, MailCheck, ShieldCheck } from "lucide-react";
import CmsAuthShell from "@/components/cms/CmsAuthShell";
import OtpBoxes from "@/components/cms/OtpBoxes";

type VerifyMode = "2fa" | "email";

export default function CmsVerifyPage() {
  const router = useRouter();
  const [mode, setMode] = useState<VerifyMode>("2fa");
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.join("").length < 6) {
      setError("Please enter all 6 digits to verify.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    router.push("/cms");
  };

  return (
    <CmsAuthShell>
      <div className="mx-auto w-full max-w-sm">
        <Link
          href="/cms/login"
          className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-[#66645E] hover:text-[#0A0A0A] mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Login
        </Link>

        {/* Mode Switcher: 2FA App vs Email 6-Digit Confirmation */}
        <div className="inline-flex w-full rounded-full bg-[#F6F5F1] p-1 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("2fa");
              setError("");
              setCode(["", "", "", "", "", ""]);
            }}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2 font-body text-xs font-medium transition-all ${
              mode === "2fa"
                ? "bg-white text-[#0A0A0A] shadow-sm font-semibold"
                : "text-[#66645E]"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#FF4D00]" />
            2FA Authenticator
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("email");
              setError("");
              setCode(["", "", "", "", "", ""]);
            }}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2 font-body text-xs font-medium transition-all ${
              mode === "email"
                ? "bg-white text-[#0A0A0A] shadow-sm font-semibold"
                : "text-[#66645E]"
            }`}
          >
            <MailCheck className="h-3.5 w-3.5 text-[#FF4D00]" />
            Email Code
          </button>
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
          {mode === "2fa" ? "Two-factor verification" : "Confirm your email"}
        </h1>
        <p className="mt-2 font-body text-sm text-[#66645E] leading-relaxed">
          {mode === "2fa"
            ? "Enter the 6-digit security code from your authenticator app."
            : "Enter the 6-digit confirmation code sent to studio@ruledlines.mw."}
        </p>

        <form
          key={shakeKey}
          onSubmit={handleSubmit}
          noValidate
          className={`mt-7 space-y-6 ${error ? "animate-shake" : ""}`}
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
            className="w-full rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer active:scale-[0.99]"
          >
            Verify & Open Dashboard
          </button>

          <div className="text-center">
            {countdown > 0 ? (
              <span className="font-body text-xs text-[#66645E]">
                Resend 6-digit code in{" "}
                <strong className="text-[#0A0A0A]">{countdown}s</strong>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setCountdown(30)}
                className="font-body text-xs font-semibold text-[#FF4D00] hover:underline cursor-pointer"
              >
                Resend 6-digit code
              </button>
            )}
          </div>
        </form>
      </div>
    </CmsAuthShell>
  );
}
