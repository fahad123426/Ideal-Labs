import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Link } from "wouter";

interface CtaButton {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface CtaBannerProps {
  title: string;
  description: string;
  buttons: CtaButton[];
}

export function CtaBanner({ title, description, buttons }: CtaBannerProps) {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section className="py-16 bg-[var(--uet-navy)] text-white">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 text-center transition-all duration-1000 ${
          isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-gray-300 mb-8 text-lg">{description}</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
          {buttons.map((btn) =>
            btn.href ? (
              <Link key={btn.label} href={btn.href} className="w-full sm:w-auto">
                <Button className="bg-uet-gold hover:bg-[var(--uet-gold-dark)] text-[var(--uet-navy)] font-semibold w-full sm:w-auto whitespace-normal h-auto py-2.5 px-4 text-center">
                  {btn.label}
                </Button>
              </Link>
            ) : (
              <Button
                key={btn.label}
                className="bg-uet-gold hover:bg-[var(--uet-gold-dark)] text-[var(--uet-navy)] font-semibold w-full sm:w-auto whitespace-normal h-auto py-2.5 px-4"
                onClick={btn.onClick}
              >
                {btn.label}
              </Button>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
