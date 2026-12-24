"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin } from "lucide-react";
import Footer from "@/components/Footer";

interface FormErrors {
  name?: string;
  email?: string;
  budget?: string;
  message?: string;
}

export function ContactSection({ showMap = false }: { showMap?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [errors, setErrors] = useState<FormErrors>({});

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!budget.trim()) {
      nextErrors.budget = "Please enter your estimated project budget.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message =
        "Please describe your project (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          budget,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message || "Could not send your message. Please try again."
        );
        setShakeKey((k) => k + 1);
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        "Network error while sending your message. Please try again."
      );
      setShakeKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 md:py-24 px-5 md:px-10 bg-white text-[#0A0A0A]"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl mb-14 md:mb-20">
            <h1 className="font-display text-4xl sm:text-6xl md:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.02] text-[#0A0A0A]">
              Let us design the whole thing.
              <span className="block text-[#FF4D00]">Contact us.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            {/* Left Info (Unboxed on White Canvas) */}
            <div className="lg:col-span-5 space-y-8 pb-2">
              <div>
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00] mb-1.5">
                  (EMAIL)
                </div>
                <a
                  href="mailto:ruledlinesstudio@gmail.com"
                  className="font-display text-lg sm:text-xl font-medium text-[#0A0A0A] hover:text-[#FF4D00] transition-colors"
                >
                  ruledlinesstudio@gmail.com
                </a>
              </div>

              <div>
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00] mb-1.5">
                  (CALL STUDIO)
                </div>
                <div className="space-y-1 font-display text-lg sm:text-xl font-medium text-[#0A0A0A]">
                  <a
                    href="tel:+265991664223"
                    className="block hover:text-[#FF4D00] transition-colors"
                  >
                    +265 991 664 223
                  </a>
                  <a
                    href="tel:+265882011965"
                    className="block hover:text-[#FF4D00] transition-colors"
                  >
                    +265 882 011 965
                  </a>
                </div>
              </div>

              <div>
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00] mb-1.5">
                  (WHATSAPP)
                </div>
                <a
                  href="https://wa.me/265985555854"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-lg sm:text-xl font-medium text-[#0A0A0A] hover:text-[#FF4D00] transition-colors"
                >
                  +265 985 555 854
                </a>
              </div>

              <div>
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00] mb-1.5">
                  (STUDIO)
                </div>
                <div className="font-display text-lg sm:text-xl font-medium text-[#0A0A0A] leading-snug">
                  Ruled Lines Studio
                  <br />
                  Area 47, Sector 4
                  <br />
                  Lilongwe, Malawi
                </div>
              </div>
            </div>

            {/* Right Form with Inline Validation & Shake Animation */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl border-2 border-[#0A0A0A] bg-white p-8 flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-[#FF4D00] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#0A0A0A]">
                      Message Sent
                    </h2>
                    <p className="mt-1 text-sm text-[#0A0A0A]/80">
                      Thank you, {name}. A principal at Ruled Lines Studio
                      Lilongwe will review your inquiry and reply within 48
                      hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setCompany("");
                        setEmail("");
                        setPhone("");
                        setBudget("");
                        setMessage("");
                        setErrors({});
                      }}
                      className="mt-4 font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#FF4D00] underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  key={shakeKey}
                  onSubmit={handleSubmit}
                  noValidate
                  className={`space-y-7 ${
                    shakeKey > 0 && Object.keys(errors).length > 0
                      ? "animate-shake"
                      : ""
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                      >
                        NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your Name"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                          errors.name
                            ? "border-[#FF4D00]"
                            : "border-[#0A0A0A] focus:border-[#FF4D00]"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#FF4D00]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                      >
                        COMPANY
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name"
                        className="w-full border-b-2 border-[#0A0A0A] bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:border-[#FF4D00] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email)
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                        }}
                        placeholder="Your email"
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

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                      >
                        PHONE NUMBER
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+265 999 000 000"
                        className="w-full border-b-2 border-[#0A0A0A] bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:border-[#FF4D00] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                    >
                      WHAT’S YOUR PROJECT BUDGET? *
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => {
                        setBudget(e.target.value);
                        if (errors.budget)
                          setErrors((prev) => ({
                            ...prev,
                            budget: undefined,
                          }));
                      }}
                      placeholder="e.g. MWK 350,000,000"
                      aria-invalid={Boolean(errors.budget)}
                      className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors ${
                        errors.budget
                          ? "border-[#FF4D00]"
                          : "border-[#0A0A0A] focus:border-[#FF4D00]"
                      }`}
                    />
                    {errors.budget && (
                      <p className="mt-1.5 text-xs font-medium text-[#FF4D00]">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-body text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2"
                    >
                      DESCRIBE YOUR PROJECT AND GOALS *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message)
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                      }}
                      placeholder="Location in Malawi, approximate area (m²), and goals"
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none transition-colors resize-none ${
                        errors.message
                          ? "border-[#FF4D00]"
                          : "border-[#0A0A0A] focus:border-[#FF4D00]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#FF4D00]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#FF4D00]/40 bg-[#FF4D00]/8 px-4 py-3 text-xs font-medium text-[#FF4D00]"
                    >
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[#FF4D00] py-3.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#0A0A0A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors active:scale-[0.99]"
                  >
                    {submitting ? "Sending message..." : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Full-Section Google Map Centered on Lilongwe, Malawi */}
      {showMap && (
        <section
          aria-label="Studio Google Map"
          className="relative w-full h-[300px] md:h-[340px] bg-[#F6F5F1] border-t border-black/10 overflow-hidden"
        >
          {!mapLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F6F5F1] text-[#0A0A0A]">
              <div className="w-40 h-[3px] rounded-full bg-black/10 overflow-hidden mb-3">
                <div className="h-full w-1/2 bg-[#FF4D00] animate-pulse rounded-full" />
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66645E]">
                Loading Studio Map · Area 47, Lilongwe
              </span>
            </div>
          )}
          <iframe
            title="Ruled Lines Studio — Area 47, Sector 4, Lilongwe, Malawi"
            src="https://maps.google.com/maps?q=-13.9626,33.7741+(Ruled+Lines+Studio)&t=&z=15&ie=UTF8&iwloc=B&output=embed"
            className={`w-full h-full border-0 block transition-opacity duration-500 ${
              mapLoaded ? "opacity-100" : "opacity-0"
            }`}
            allowFullScreen
            loading="eager"
            onLoad={() => setMapLoaded(true)}
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href="https://maps.google.com/?q=-13.9626,33.7741"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2.5 rounded-full bg-[#0A0A0A]/92 backdrop-blur-md px-4 py-2 text-white shadow-lg border border-white/15 hover:bg-[#FF4D00] transition-colors"
          >
            <MapPin className="h-4 w-4 text-[#FF4D00] shrink-0" />
            <span className="font-body text-xs font-medium">
              Ruled Lines Studio · Area 47, Sector 4
            </span>
          </a>
        </section>
      )}
    </>
  );
}

export default function ContactAndFooter() {
  return (
    <>
      <ContactSection />
      <Footer />
    </>
  );
}
