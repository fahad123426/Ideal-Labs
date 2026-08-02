import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { GraduationCap, Microscope, Building, Check } from "lucide-react";

const collaborationTypes = [
  {
    icon: GraduationCap,
    title: "For Students",
    description: "Join our research teams, work on cutting-edge projects, and gain hands-on experience with industry mentors.",
    benefits: ["Research Opportunities", "Mentorship Programs", "Industry Exposure"],
    buttonText: "Apply Now",
    buttonClass: "bg-[var(--uet-navy)] text-white hover:bg-[var(--uet-navy-dark)]",
    bgClass: "bg-[var(--uet-navy)]",
  },
  {
    icon: Microscope,
    title: "For Researchers",
    description: "Collaborate on interdisciplinary projects, access state-of-the-art facilities, and publish in top venues.",
    benefits: ["Funding Support", "Collaboration Network", "Publication Support"],
    buttonText: "Join Research",
    buttonClass: "bg-[var(--uet-teal)] text-white hover:bg-[var(--uet-teal-dark)]",
    bgClass: "bg-[var(--uet-teal)]",
  },
  {
    icon: Building,
    title: "For Industry",
    description: "Partner with us to solve real-world challenges, access talent, and drive innovation in your sector.",
    benefits: ["Custom Solutions", "Talent Pipeline", "Technology Transfer"],
    buttonText: "Partner With Us",
    buttonClass: "bg-[var(--uet-gold)] text-[var(--uet-navy)] hover:bg-[var(--uet-gold-dark)]",
    bgClass: "bg-[var(--uet-gold)]",
  },
];

export function CollaborationSection() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold uet-navy mb-6" data-testid="collaboration-title">
            Join Our Mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="collaboration-subtitle">
            Whether you're a student, researcher, or industry partner, there are multiple ways to collaborate with IDEAL Labs.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {collaborationTypes.map((type, index) => (
            <CollaborationCard key={type.title} type={type} index={index} onButtonClick={scrollToContact} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollaborationCard({ 
  type, 
  index, 
  onButtonClick 
}: { 
  type: typeof collaborationTypes[0]; 
  index: number;
  onButtonClick: () => void;
}) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = type.icon;

  return (
    <Card
      ref={ref}
      className={`bg-gray-50 card-hover transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
      data-testid={`collaboration-card-${type.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-8 text-center">
        <div className={`w-16 h-16 ${type.bgClass} rounded-xl flex items-center justify-center mx-auto mb-6`}>
          <Icon className="text-white w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold uet-navy mb-4" data-testid={`collaboration-title-${type.title.toLowerCase().replace(/\s+/g, '-')}`}>
          {type.title}
        </h3>
        <p className="text-gray-600 mb-6" data-testid={`collaboration-description-${type.title.toLowerCase().replace(/\s+/g, '-')}`}>
          {type.description}
        </p>
        <ul className="space-y-2 text-sm text-gray-700 mb-6">
          {type.benefits.map((benefit) => (
            <li 
              key={benefit} 
              className="flex items-center justify-center"
              data-testid={`collaboration-benefit-${benefit.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Check className="text-uet-gold w-4 h-4 mr-2" />
              {benefit}
            </li>
          ))}
        </ul>
        <Button
          onClick={onButtonClick}
          className={`${type.buttonClass} px-6 py-3 transition-colors`}
          data-testid={`collaboration-button-${type.title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {type.buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}
