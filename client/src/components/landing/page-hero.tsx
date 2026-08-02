import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Link } from "wouter";

interface HeroButton {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
}

interface PageHeroProps {
  logo?: string;
  logoAlt?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description: string;
  buttons?: HeroButton[];
  gradientClass?: string;
  logoClassName?: string;
  logoWrapperClassName?: string;
  children?: React.ReactNode;
}

export function PageHero({
  logo,
  logoAlt,
  badge,
  title,
  subtitle,
  description,
  buttons = [],
  gradientClass = "bg-gradient-to-br from-[var(--uet-navy)] to-[var(--uet-teal)]",
  logoClassName = "w-24 h-24 mb-6 rounded-full",
  logoWrapperClassName,
  children,
}: PageHeroProps) {
  const { ref, isIntersecting } = useIntersectionObserver();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={`pt-24 pb-16 ${gradientClass} text-white relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-uet-gold rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-white rounded-full animate-pulse" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {logo &&
                (logoWrapperClassName ? (
                  <div className={logoWrapperClassName}>
                    <img
                      src={logo}
                      alt={logoAlt ?? ""}
                      className={logoClassName ?? "max-w-full max-h-full object-contain"}
                    />
                  </div>
                ) : (
                  <img src={logo} alt={logoAlt ?? ""} className={logoClassName} />
                ))}
              {badge && (
                <p className="text-uet-gold font-semibold mb-2 tracking-wide uppercase text-sm">
                  {badge}
                </p>
              )}
              {subtitle && (
                <p className="text-lg text-gray-200 mb-2 font-light">{subtitle}</p>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{title}</h1>
              <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">{description}</p>
              {buttons.length > 0 && (
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  {buttons.map((btn) => {
                    const isPrimary = btn.variant !== "outline";
                    const className = isPrimary
                      ? "bg-uet-gold hover:bg-[var(--uet-gold-dark)] text-[var(--uet-navy)] font-semibold whitespace-normal text-center h-auto py-2.5 px-4"
                      : "border-2 border-white bg-transparent text-white hover:bg-white hover:text-[var(--uet-navy)] font-semibold whitespace-normal text-center h-auto py-2.5 px-4";
                    const variant = isPrimary ? "default" : "ghost";

                    if (btn.href) {
                      return (
                        <Link key={btn.label} href={btn.href}>
                          <Button className={className} variant={variant}>{btn.label}</Button>
                        </Link>
                      );
                    }
                    return (
                      <Button
                        key={btn.label}
                        className={className}
                        variant={variant}
                        onClick={btn.onClick ?? (() => scrollTo("contact"))}
                      >
                        {btn.label}
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
            {children && <div>{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
