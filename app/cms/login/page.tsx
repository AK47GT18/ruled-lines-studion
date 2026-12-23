"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import CmsAuthShell from "@/components/cms/CmsAuthShell";

interface LoginErrors {
  email?: string;
  password?: string;
}

export default function CmsLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("studio@ruledlines.mw");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: LoginErrors = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid studio email address.";
    }
    if (!password || password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrors({});
    router.push(`/cms/verify?email=${encodeURIComponent(email.trim())}`);
  };

  return (
    <CmsAuthShell>
      <div className="mx-auto w-full max-w-md">
        <div className="mb-7">
          <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-1.5">
            Studio Portal
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0A0A0A]">
            Hi Architect.
            <span className="block text-[#A3A098]">Sign in to CMS.</span>
          </h1>
        </div>

        <form
          key={shakeKey}
          onSubmit={handleSubmit}
          noValidate
          className={`space-y-5 ${
            shakeKey > 0 && Object.keys(errors).length > 0
              ? "animate-shake"
              : ""
          }`}
        >
          {/* Email Underline Input (Matches Contact Form) */}
          <div>
            <label
              htmlFor="cms-email"
              className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
            >
              STUDIO EMAIL *
            </label>
            <input
              id="cms-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="studio@ruledlines.mw"
              aria-invalid={Boolean(errors.email)}
              className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                errors.email
                  ? "border-[#FF4D00]"
                  : "border-[#0A0A0A] focus:border-[#FF4D00]"
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-[#FF4D00]">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Underline Input (Matches Contact Form) */}
          <div>
            <label
              htmlFor="cms-password"
              className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
            >
              PASSWORD *
            </label>
            <div className="relative">
              <input
                id="cms-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password)
                    setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                className={`w-full border-b-2 bg-transparent py-2.5 pr-10 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                  errors.password
                    ? "border-[#FF4D00]"
                    : "border-[#0A0A0A] focus:border-[#FF4D00]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-1 top-1/2 -translate-y-1/2 text-[#0A0A0A]/60 hover:text-[#FF4D00]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs font-medium text-[#FF4D00]">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Link
              href="/cms/verify"
              className="font-body text-xs font-semibold text-[#0A0A0A] hover:text-[#FF4D00] transition-colors"
            >
              Verify with 2FA Code
            </Link>
            <Link
              href="/cms/forgot-password"
              className="font-body text-xs font-semibold text-[#FF4D00] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer active:scale-[0.99]"
          >
            Login to Studio CMS
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 font-body text-xs text-[#66645E]">
          Need studio access?{" "}
          <Link
            href="/contact-us"
            className="font-semibold text-[#FF4D00] hover:underline"
          >
            Request Invite
          </Link>
        </p>
      </div>
    </CmsAuthShell>
  );
}
