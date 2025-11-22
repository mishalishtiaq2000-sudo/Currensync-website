interface StatCardProps {
  number: string;
  label: string;
}

export function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="bg-muted p-5 rounded-lg text-center border-l-4 border-primary" data-testid={`card-stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="text-3xl font-bold text-primary mb-1" data-testid={`text-stat-number-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {number}
      </div>
      <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {label}
      </div>
    </div>
  );
}
