import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import PageLoader from "@/components/PageLoader";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageLoader />
      <Navbar />
      <HeroSection />
      <SkillsMarquee />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

export default Index;
