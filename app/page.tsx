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
    <section className="w-full h-[68vh] min-h-[500px] sm:h-[78vh] sm:min-h-[620px] max-h-[880px] bg-[#ECEAE4] border-y border-black/10 animate-pulse" />
  ),
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <link
        rel="preload"
        href="/models/residence-study.glb"
        as="fetch"
        crossOrigin="anonymous"
      />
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
