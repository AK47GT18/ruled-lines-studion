import Navbar from "@/components/Navbar";
import HeroShowcase from "@/components/HeroShowcase";
import HouseBuildSequence from "@/components/HouseBuildSequence";
import ThreePavilion from "@/components/ThreePavilion";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import ProjectsAndStudio from "@/components/ProjectsAndStudio";
import ReviewsAndFaq from "@/components/ReviewsAndFaq";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* 01 // FULL-BLEED HERO WITH ARCHITECTURAL SHUTTER SLIDER */}
        <HeroShowcase />

        {/* 02 // MOTIVEONE-STYLE SCROLL-SCRUBBED HOUSE BUILD SEQUENCE */}
        <HouseBuildSequence />

        {/* 03 // INTERACTIVE 3D ARCHITECTURAL PAVILION */}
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
