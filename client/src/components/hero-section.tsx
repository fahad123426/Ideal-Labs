import { Button } from "@/components/ui/button";
import { ChevronDown, Brain } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export function HeroSection() {
  const { ref, isIntersecting } = useIntersectionObserver();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-uet-gold rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-32 w-24 h-24 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-uet-teal rounded-full animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            ref={ref}
            className={`text-white transition-all duration-1000 ${
              isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-[1.1]">
              <span className="block" data-testid="hero-title-ideal">IDEAL</span>
              <span className="block text-uet-gold" data-testid="hero-title-labs">Labs</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl mb-6 text-gray-200 font-light leading-relaxed" data-testid="hero-subtitle">
              Intelligence • Data • Engineering • Algorithms • Language
            </p>
            <p className="text-base sm:text-lg mb-8 text-gray-300 max-w-xl leading-relaxed" data-testid="hero-description">
              Pioneering interdisciplinary research at UET Lahore, where imagination meets innovation to create technology that makes the world smarter, safer, and more connected.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("research")}
                className="bg-uet-gold hover:bg-[var(--uet-gold-dark)] text-[var(--uet-navy)] px-8 py-4 text-base font-semibold transition-all transform hover:scale-105"
                data-testid="button-explore-research"
              >
                Explore Research
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("contact")}
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-[var(--uet-navy)] px-8 py-4 text-base font-semibold transition-all"
                data-testid="button-join-team"
              >
                Join Our Team
              </Button>
            </div>
          </div>
          
          <div className={`relative transition-all duration-1000 delay-300 ${
            isIntersecting ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}>
            {/* Modern AI research lab visualization */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="h-3 bg-uet-gold rounded-full animate-pulse"></div>
                  <div className="h-2 bg-white/60 rounded-full w-3/4"></div>
                  <div className="h-2 bg-white/40 rounded-full w-1/2"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-3 bg-uet-teal rounded-full animate-pulse"></div>
                  <div className="h-2 bg-white/60 rounded-full w-4/5"></div>
                  <div className="h-2 bg-white/40 rounded-full w-2/3"></div>
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-12 h-12 bg-uet-gold rounded-full flex items-center justify-center animate-pulse">
                  <Brain className="text-[var(--uet-navy)] w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <button
          onClick={() => scrollToSection("about")}
          data-testid="scroll-indicator"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
