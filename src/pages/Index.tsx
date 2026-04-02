import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ConceptSection from "@/components/ConceptSection";
import PlatformSection from "@/components/PlatformSection";
import DestinationsSection from "@/components/DestinationsSection";
import CTASection from "@/components/CTASection";
import TestimonialsSection from "@/components/TestimonialsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <div id="concept">
        <ConceptSection />
      </div>
      <div id="plateforme">
        <PlatformSection />
      </div>
      <div id="destinations">
        <DestinationsSection />
      </div>
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Index;
