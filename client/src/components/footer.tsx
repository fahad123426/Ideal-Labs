import { Linkedin, Twitter, Facebook, Youtube } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    if (window.location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const ecosystemLinks = [
    { label: "IDEAL Labs", href: "/ideal-labs" },
    { label: "IDEAL-Q Lab", href: "/ideal-q" },
    { label: "Cube Software", href: "/cube-software" },
  ];

  const quickLinks = [
    { id: "about", label: "About Us" },
    { id: "research", label: "Research" },
    { id: "team", label: "Team" },
    { id: "impact", label: "Impact" },
    { id: "contact", label: "Contact" },
  ];

  const resources = [
    { label: "Publications", href: "#" },
    { label: "Open Source", href: "#" },
    { label: "Datasets", href: "#" },
    { label: "News", href: "#" },
    { label: "Events", href: "#" },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Youtube, href: "#" },
  ];

  return (
    <footer className="bg-[var(--uet-navy)] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                <img src="/IDEAL-logo.png" alt="" />
              </div>
              <div>
                <h3 className="text-xl font-bold" data-testid="footer-title">IDEAL Labs</h3>
                <p className="text-gray-300" data-testid="footer-subtitle">UET Lahore</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md" data-testid="footer-description">
              Pioneering interdisciplinary research in Intelligence, Data, Engineering, Algorithms, and Language to create technology that makes the world smarter, safer, and more connected.
            </p>
            <ul className="space-y-2 mb-6">
              {ecosystemLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-uet-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    className="text-gray-300 hover:text-uet-gold transition-colors"
                    data-testid={`footer-social-${index}`}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-quicklinks-title">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-uet-gold transition-colors text-left"
                    data-testid={`footer-link-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-resources-title">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a
                    href={resource.href}
                    className="text-gray-300 hover:text-uet-gold transition-colors"
                    data-testid={`footer-resource-${resource.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300" data-testid="footer-copyright">
            &copy; 2025 IDEAL Labs, University of Engineering and Technology, Lahore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
