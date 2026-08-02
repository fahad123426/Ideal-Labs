import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ResearchSection } from "@/components/research-section";
import { ProjectsSection } from "@/components/projects-section";
import { TeamSection } from "@/components/team-section";
import { ImpactSection } from "@/components/impact-section";
import { CollaborationSection } from "@/components/collaboration-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <ProjectsSection />
      <TeamSection />
      <ImpactSection />
      <CollaborationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
