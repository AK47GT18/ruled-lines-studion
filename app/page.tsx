import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroShowcase from "@/components/HeroShowcase";
import HouseBuildSequence from "@/components/HouseBuildSequence";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import ProjectsAndStudio from "@/components/ProjectsAndStudio";
import ReviewsAndFaq from "@/components/ReviewsAndFaq";
import Footer from "@/components/Footer";

const ThreePavilion = dynamic(() => import("@/components/ThreePavilion"), {
  loading: () => (
    <section className="py-20 md:py-28 px-5 md:px-10 bg-white border-t border-black/8">
      <div className="mx-auto max-w-[1400px] h-[500px] rounded-[24px] bg-[#F6F5F1] animate-pulse" />
    </section>
  ),
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* 01 // FULL-BLEED HERO WITH ARCHITECTURAL SHUTTER SLIDER */}
        <HeroShowcase />

        {/* 02 // INTERACTIVE HOUSE BUILD SEQUENCE */}
        <HouseBuildSequence />

        {/* 03 // LAZY-LOADED INTERACTIVE 3D ARCHITECTURAL PAVILION */}
        <ThreePavilion />

        {/* 04 // INTERACTIVE ELECTRONIC FLOOR PLAN & SPECS */}
        <InteractiveFloorPlan />

        {/* 05 & 06 // SELECTED WORK, INTERIOR GALLERY & STUDIO */}
        <ProjectsAndStudio />

        {/* 07 // CLIENT REVIEWS & FAQ */}
        <ReviewsAndFaq />
      </main>

      <Footer />
    </div>
  );
}
