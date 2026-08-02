import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ArrowRight } from "lucide-react";

interface PipelineFlowProps {
  steps: string[];
  title?: string;
}

export function PipelineFlow({ steps, title }: PipelineFlowProps) {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {title && <h3 className="text-xl font-semibold uet-navy text-center mb-8">{title}</h3>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-w-6xl mx-auto">
        {steps.map((step, i) => (
          <div key={step} className="relative flex items-center">
            <div className="bg-[var(--uet-navy)] text-white px-4 py-3 rounded-lg text-sm font-medium text-center w-full shadow-md leading-snug">
              {step}
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="hidden xl:block absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--uet-gold)] z-10" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
