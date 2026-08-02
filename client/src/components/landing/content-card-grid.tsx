import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import type { LucideIcon } from "lucide-react";

export interface ContentCardItem {
  title: string;
  description: string;
  icon?: LucideIcon;
  color?: string;
  status?: string;
}

interface ContentCardGridProps {
  items: ContentCardItem[];
  columns?: 2 | 3 | 4;
}

export function ContentCardGrid({ items, columns = 3 }: ContentCardGridProps) {
  const gridClass =
    columns === 2
      ? "grid md:grid-cols-2 gap-6 items-stretch"
      : columns === 4
        ? "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        : "grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch";

  return (
    <div className={gridClass}>
      {items.map((item, index) => (
        <AnimatedCard key={item.title} item={item} index={index} />
      ))}
    </div>
  );
}

function AnimatedCard({ item, index }: { item: ContentCardItem; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = item.icon;

  return (
    <Card
      ref={ref}
      className={`card-hover bg-gray-50 border-0 shadow-md h-full transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <CardHeader className="pb-2 space-y-3">
        {Icon && (
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: item.color ?? "var(--uet-navy)" }}
          >
            <Icon className="text-white w-6 h-6" />
          </div>
        )}
        <div className="space-y-2">
          <CardTitle className="text-lg uet-navy leading-snug break-words">{item.title}</CardTitle>
          {item.status && (
            <Badge variant="secondary" className="text-xs w-fit">
              {item.status}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
      </CardContent>
    </Card>
  );
}
