import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { ContactSection } from "@/components/ContactAndFooter";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us — Ruled Lines Studio",
  description:
    "Start a residential, pavilion, or interior architecture commission with Ruled Lines Studio in San Francisco.",
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-20 md:pt-24">
        <ContactSection showMap />
      </main>
      <Footer />
    </div>
  );
}
