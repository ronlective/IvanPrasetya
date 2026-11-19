"use client";

import { useState } from "react";
import AboutClusterSection from "@/components/AboutClusterSection";
import ContactModal from "@/components/ContactModal";
import CtaFooterSection from "@/components/CtaFooterSection";
import ExplorationSection from "@/components/ExplorationSection";
import HeroSection from "@/components/HeroSection";
import IntroBentoSection from "@/components/IntroBentoSection";
import Navbar from "@/components/Navbar";
import PrinciplesQuoteSection from "@/components/PrinciplesQuoteSection";
import ProjectsShowcaseSection from "@/components/ProjectsShowcaseSection";
import SwarmBuildIntro from "@/components/SwarmBuildIntro";
import WorkflowTimelineSection from "@/components/WorkflowTimelineSection";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <SwarmBuildIntro />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0041E8] focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main id="main-content">
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <IntroBentoSection onOpenContact={() => setContactOpen(true)} />
        <AboutClusterSection onOpenContact={() => setContactOpen(true)} />
        <WorkflowTimelineSection />
        <ProjectsShowcaseSection onOpenContact={() => setContactOpen(true)} />
        <ExplorationSection />
        <PrinciplesQuoteSection />
      </main>

      <CtaFooterSection onOpenContact={() => setContactOpen(true)} />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
