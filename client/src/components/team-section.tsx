import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Linkedin, Mail, Users, GraduationCap } from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Syed Khaldoon Khurshid",
    role: "Founder & Lab Director",
    description: "Provides strategic direction, oversees lab operations, leads vision-setting, and mentors research teams with expertise in AI and computational systems.",
    image: "/khaldoon.jpg",
    links: [
      { icon: Linkedin, href: "" },
      { icon: Mail, href: "https://www.linkedin.com/in/khaldoon-syed-khurshid-phd/" },
    ],
  },
  {
    name: "Prof. Dr. Muhammad Aslam",
    role: "Co-Director",
    description: "Supports lab administration, facilitates academic collaboration, and guides domain-specific research with extensive experience in engineering systems.",
    image: "/aslam.png",
    links: [
      { icon: Linkedin, href: "https://www.linkedin.com/in/muhammad-aslam-329137202/" },
      { icon: Mail, href: "#" },
    ],
  },
  {
    name: "Research Teams",
    role: "Student Researchers",
    description: "Talented undergraduate and graduate students driving innovation through hands-on research projects and collaborative problem-solving.",
    image: "/student.png",
    links: [
      { icon: Users, href: "https://www.linkedin.com/company/ideallabs/posts/?feedView=all" },
      { icon: GraduationCap, href: "#" },
    ],
  },
];

export function TeamSection() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold uet-navy mb-6" data-testid="team-title">
            Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="team-subtitle">
            Visionary leaders driving innovation and research excellence at IDEAL Labs.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <Card
      ref={ref}
      className={`bg-gray-50 card-hover transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
      data-testid={`team-card-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-8 text-center">
        <img
          src={member.image}
          alt={`${member.name}, ${member.role}`}
          className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-lg"
          data-testid={`team-image-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
        />
        <h3 className="text-xl sm:text-2xl font-bold uet-navy mb-2 leading-snug" data-testid={`team-name-${member.name.toLowerCase().replace(/\s+/g, '-')}`}>
          {member.name}
        </h3>
        <p className="text-uet-gold font-semibold mb-4" data-testid={`team-role-${member.name.toLowerCase().replace(/\s+/g, '-')}`}>
          {member.role}
        </p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6" data-testid={`team-description-${member.name.toLowerCase().replace(/\s+/g, '-')}`}>
          {member.description}
        </p>
        <div className="flex justify-center space-x-4">
          {member.links.map((link, linkIndex) => {
            const Icon = link.icon;
            return (
              <a
                key={linkIndex}
                href={link.href}
                className="text-[var(--uet-navy)] hover:text-[var(--uet-teal)] transition-colors"
                data-testid={`team-link-${member.name.toLowerCase().replace(/\s+/g, '-')}-${linkIndex}`}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
