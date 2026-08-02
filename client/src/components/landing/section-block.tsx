import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface SectionBlockProps {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function SectionBlock({
  id,
  title,
  subtitle,
  children,
  className = "py-16 bg-white",
  dark = false,
}: SectionBlockProps) {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id={id} className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-1000 ${
            isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2
            className={`text-3xl lg:text-4xl font-bold mb-4 leading-tight px-2 ${
              dark ? "text-white" : "uet-navy"
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed px-2 ${
                dark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
