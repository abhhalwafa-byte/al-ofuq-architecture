"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ConstructionJourney from "@/components/ConstructionJourney";
import ProjectOverview from "@/components/ProjectOverview";
import ArchitecturalFeatures from "@/components/ArchitecturalFeatures";
import ProjectGallery from "@/components/ProjectGallery";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import InquiryModal from "@/components/InquiryModal";

export default function ExperienceShell() {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#070b14] text-[#f6f4ef]">
      <Navbar onOpenInquiry={() => setInquiryOpen(true)} />
      <main>
        <HeroSection />
        <ConstructionJourney />
        <ProjectOverview onOpenInquiry={() => setInquiryOpen(true)} />
        <ArchitecturalFeatures />
        <ProjectGallery />
        <CallToAction onOpenInquiry={() => setInquiryOpen(true)} />
      </main>
      <Footer onOpenInquiry={() => setInquiryOpen(true)} />
      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
