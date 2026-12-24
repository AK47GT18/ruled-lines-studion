import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { ContactSection } from "@/components/ContactAndFooter";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us — Ruled Lines Studio",
  description:
    "Let us design the whole thing. Start a 360 architecture, interior, landscape, and boundary commission with Ruled Lines Studio in Area 47, Sector 4, Lilongwe, Malawi.",
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <link rel="preconnect" href="https://maps.google.com" />
      <link rel="preconnect" href="https://maps.googleapis.com" />
      <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="" />
      <Navbar />
      <main className="pt-20 md:pt-24">
        <ContactSection showMap />
      </main>
      <Footer />
    </div>
  );
}
