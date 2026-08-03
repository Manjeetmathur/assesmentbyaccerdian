"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import PartnershipsSection from "@/components/PartnershipsSection";
import AccredianEdgeSection from "@/components/AccredianEdgeSection";
import DomainExpertiseSection from "@/components/DomainExpertiseSection";
import CourseSegmentationSection from "@/components/CourseSegmentationSection";
import WhoShouldJoinSection from "@/components/WhoShouldJoinSection";
import CatFrameworkSection from "@/components/CatFrameworkSection";
import HowWeDeliverSection from "@/components/HowWeDeliverSection";
import FaqSection from "@/components/FaqSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LeadCtaBanner from "@/components/LeadCtaBanner";
import Footer from "@/components/Footer";
import EnquireModal from "@/components/EnquireModal";
import SubmissionsModal from "@/components/SubmissionsModal";

export default function Home() {
  const [isEnquireOpen, setIsEnquireOpen] = useState(false);
  const [isSubmissionsOpen, setIsSubmissionsOpen] = useState(false);

  const handleOpenEnquire = () => setIsEnquireOpen(true);
  const handleCloseEnquire = () => setIsEnquireOpen(false);

  const handleOpenSubmissions = () => setIsSubmissionsOpen(true);
  const handleCloseSubmissions = () => setIsSubmissionsOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar
        onOpenEnquire={handleOpenEnquire}
        onOpenSubmissions={handleOpenSubmissions}
      />

      {/* Main Landing Content */}
      <main className="flex-grow">
        <HeroSection onOpenEnquire={handleOpenEnquire} />
        <StatsSection />
        <PartnershipsSection />
        <AccredianEdgeSection />
        <DomainExpertiseSection onOpenEnquire={handleOpenEnquire} />
        <CourseSegmentationSection onOpenEnquire={handleOpenEnquire} />
        <WhoShouldJoinSection onOpenEnquire={handleOpenEnquire} />
        <CatFrameworkSection onOpenEnquire={handleOpenEnquire} />
        <HowWeDeliverSection onOpenEnquire={handleOpenEnquire} />
        <FaqSection onOpenEnquire={handleOpenEnquire} />
        <TestimonialsSection />
        <LeadCtaBanner onOpenEnquire={handleOpenEnquire} />
      </main>

      {/* Footer */}
      <Footer onOpenEnquire={handleOpenEnquire} />

      {/* Enquire Lead Modal */}
      <EnquireModal
        isOpen={isEnquireOpen}
        onClose={handleCloseEnquire}
      />

      {/* Submissions Admin Data Viewer Modal */}
      <SubmissionsModal
        isOpen={isSubmissionsOpen}
        onClose={handleCloseSubmissions}
      />
    </div>
  );
}
