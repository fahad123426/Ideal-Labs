import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";

const ecosystemLinks = [
  { id: "ideal-labs", label: "IDEAL Labs", path: "/ideal-labs" },
  { id: "ideal-q", label: "IDEAL-Q Lab", path: "/ideal-q" },
  { id: "cube-software", label: "Cube Software", path: "/cube-software" },
];

const exploreLinks = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "team", label: "Team" },
  { id: "impact", label: "Impact" },
];

const mediaLinks = [
  { id: "videos", label: "Videos", path: "/videos" },
  { id: "blogs", label: "Blogs", path: "/blogs" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (location !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinkClass =
    "text-sm text-gray-700 hover:text-[var(--uet-navy)] transition-colors whitespace-nowrap";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/98 backdrop-blur-sm shadow-sm"
          : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <Link href="/" className="flex items-center space-x-3 shrink-0 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center shrink-0">
              <img src="/IDEAL-logo.png" alt="IDEAL Labs logo" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold uet-navy leading-tight truncate">IDEAL Labs</h1>
              <p className="text-xs text-gray-600 leading-tight">UET Lahore</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link href="/" className={`${navLinkClass} px-2 xl:px-3 py-2`} data-testid="nav-home">
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`${navLinkClass} inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-md hover:bg-gray-50 outline-none`}
                data-testid="nav-ecosystem"
              >
                Ecosystem
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {ecosystemLinks.map((link) => (
                  <DropdownMenuItem key={link.id} asChild>
                    <Link href={link.path} className="cursor-pointer" data-testid={`nav-${link.id}`}>
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`${navLinkClass} inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-md hover:bg-gray-50 outline-none`}
                data-testid="nav-explore"
              >
                Explore
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                {exploreLinks.map((link) => (
                  <DropdownMenuItem
                    key={link.id}
                    className="cursor-pointer"
                    onClick={() => scrollToSection(link.id)}
                    data-testid={`nav-${link.id}`}
                  >
                    {link.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {mediaLinks.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className={`${navLinkClass} px-2 xl:px-3 py-2`}
                data-testid={`nav-${link.id}`}
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() => scrollToSection("contact")}
              className={`${navLinkClass} px-2 xl:px-3 py-2`}
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-2 pt-2 pb-4 space-y-1">
              <Link
                href="/"
                className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-[var(--uet-navy)] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-nav-home"
              >
                Home
              </Link>

              <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                Ecosystem
              </p>
              {ecosystemLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-[var(--uet-navy)] hover:bg-gray-50 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.id}`}
                >
                  {link.label}
                </Link>
              ))}

              <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                Explore
              </p>
              {exploreLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-[var(--uet-navy)] hover:bg-gray-50 rounded-md transition-colors"
                  data-testid={`mobile-nav-${link.id}`}
                >
                  {link.label}
                </button>
              ))}

              <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                Media
              </p>
              {mediaLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-[var(--uet-navy)] hover:bg-gray-50 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${link.id}`}
                >
                  {link.label}
                </Link>
              ))}

              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2.5 text-gray-700 hover:text-[var(--uet-navy)] hover:bg-gray-50 rounded-md transition-colors"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
