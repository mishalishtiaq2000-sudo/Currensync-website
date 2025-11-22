import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="text-center p-8 rounded-lg transition-transform duration-300 hover:-translate-y-1" data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="inline-flex items-center justify-center w-16 h-16 mb-5 text-primary">
        <Icon className="w-10 h-10" data-testid={`icon-${title.toLowerCase().replace(/\s+/g, '-')}`} />
      </div>
      <h3 className="text-xl font-semibold mb-4 text-primary" data-testid={`text-feature-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {description}
      </p>
    </div>
  );
}
