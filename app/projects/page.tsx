import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import ThreePavilion from "@/components/ThreePavilion";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects — Ruled Lines Studio",
  description:
    "Explore selected monolithic residences, pavilions, electronic floor plans, and interactive 3D massing studies by Ruled Lines Studio.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <main className="pt-20 md:pt-24">
        <ProjectsCatalog />
        <InteractiveFloorPlan />
        <ThreePavilion />
      </main>
      <Footer />
    </div>
  );
}
