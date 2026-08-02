import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { AnimatedCounter } from "@/components/animated-counter";
import { Award, Handshake, Globe, Users, Droplet } from "lucide-react";

const achievements = [
  {
    icon: Award,
    title: "Research Excellence Awards",
    description: "Multiple national and international recognitions",
  },
  {
    icon: Handshake,
    title: "Industry Partnerships",
    description: "Collaborating with leading tech companies",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Solutions deployed across multiple countries",
  },
  {
    icon: Users,
    title: "Collaboration with SOCO Engineers",
    description: "Joint R&D initiative with SOCO Engineers on applied water systems",
  },
  {
    icon: Droplet,
    title: "Water Resource Project",
    description: "Pilot implementation of water intelligence & monitoring systems",
  },
];

export function ImpactSection() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();
  const { ref: contentRef, isIntersecting: contentVisible } = useIntersectionObserver();

  return (
    <section id="impact" className="py-20 bg-gradient-to-br from-[var(--uet-navy)] to-[var(--uet-teal)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="impact-title">
            Impact & Achievements
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto" data-testid="impact-subtitle">
            Measuring our success through tangible outcomes and meaningful contributions to society.
          </p>
        </div>
        
        <div
          ref={contentRef}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className={`transition-all duration-1000 ${
            contentVisible ? "opacity-100 -translate-x-0" : "opacity-0 -translate-x-8"
          }`}>
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Advanced data visualization dashboard showing research analytics and metrics"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="impact-image"
            />
          </div>
          
          <div className={`transition-all duration-1000 delay-200 ${
            contentVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}>
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-uet-gold mb-4">
                  <AnimatedCounter end={25} className="text-5xl font-bold text-uet-gold" />
                </div>
                <p className="text-lg text-gray-200" data-testid="stat-publications-label">Publications</p>
                <p className="text-sm text-gray-300 mt-2" data-testid="stat-publications-description">In top-tier journals and conferences</p>
              </div>
              
              <div className="text-center">
                <div className="text-5xl font-bold text-uet-gold mb-4">
                  <AnimatedCounter end={2} className="text-5xl font-bold text-uet-gold" />
                </div>
                <p className="text-lg text-gray-200" data-testid="stat-partners-label">Industry Partners</p>
                <p className="text-sm text-gray-300 mt-2" data-testid="stat-partners-description">Active collaborations</p>
              </div>
              
              {/* <div className="text-center">
                <div className="text-5xl font-bold text-uet-gold mb-4">
                  <AnimatedCounter end={8} className="text-5xl font-bold text-uet-gold" />
                </div>
                <p className="text-lg text-gray-200" data-testid="stat-patents-label">Patents Filed</p>
                <p className="text-sm text-gray-300 mt-2" data-testid="stat-patents-description">Innovative technologies</p>
              </div> */}
              
              <div className="text-center">
                <div className="text-5xl font-bold text-uet-gold mb-4">
                  <AnimatedCounter end={200} className="text-5xl font-bold text-uet-gold" />
                </div>
                <p className="text-lg text-gray-200" data-testid="stat-trained-label">Students Trained</p>
                <p className="text-sm text-gray-300 mt-2" data-testid="stat-trained-description">Across all programs</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={achievement.title}
                    className="flex items-center space-x-4"
                    data-testid={`achievement-${achievement.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="w-12 h-12 bg-uet-gold rounded-full flex items-center justify-center">
                      <Icon className="text-[var(--uet-navy)] w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">{achievement.title}</h4>
                      <p className="text-gray-300">{achievement.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
