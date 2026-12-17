import { useState } from "react";
import CustomCursor from "@/components/portfolio/CustomCursor";
import Preloader from "@/components/portfolio/Preloader";
import Navbar from "@/components/portfolio/Navbar";
import Hero3DSection from "@/components/portfolio/Hero3DSection";
import MarqueeBanner from "@/components/portfolio/MarqueeBanner";
import AboutSection from "@/components/portfolio/AboutSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ServicesSection from "@/components/portfolio/ServicesSection";
import CertificationsSection from "@/components/portfolio/CertificationsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import FinalCTA from "@/components/portfolio/FinalCTA";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <div className="min-h-screen bg-[#070709] text-foreground relative overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* Custom Magnetic Cursor */}
      <CustomCursor />

      {/* Luxury Loading Experience */}
      {!loadingComplete && (
        <Preloader onComplete={() => setLoadingComplete(true)} />
      )}

      {/* Background Architectural Canvas Noise & Grid */}
      <div className="fixed inset-0 bg-noise mix-blend-overlay z-[1] pointer-events-none opacity-40" />
      <div className="fixed inset-0 bg-grid-pattern z-[1] pointer-events-none opacity-30" />

      {/* Navigation */}
      <Navbar />

      {/* Main Flagship Content */}
      <main className="relative z-10">
        {/* Interactive 3D Depth-Displaced Portrait Hero Section */}
        <Hero3DSection />

        {/* Section 12: Subtle Horizontal Marquee */}
        <MarqueeBanner />

        {/* Section 11: About — More than a developer */}
        <AboutSection />

        {/* Section 13 & 14: Selected Work — Large Editorial Presentations */}
        <ProjectsSection />

        {/* Section 15: Skills — Interactive Typography */}
        <SkillsSection />

        {/* Section 18: Experience & Education Timeline */}
        <ExperienceSection />

        {/* Section 16 & 17: Services & Why Work With Me */}
        <ServicesSection />

        {/* Section 18: Certifications & Badges */}
        <CertificationsSection />

        {/* Section 21: Contact & Inquiry */}
        <ContactSection />

        {/* Section 22: Final CTA */}
        <FinalCTA />
      </main>

      {/* Section 23: Minimal Footer */}
      <Footer />
    </div>
  );
};

export default Index;
