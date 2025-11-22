import { Card } from "@/components/ui/card";
import type { Country } from "@shared/schema";

interface CountryCardProps {
  country: Country;
  onClick?: () => void;
}

export function CountryCard({ country, onClick }: CountryCardProps) {
  return (
    <Card
      className="overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-card-border"
      onClick={onClick}
      data-testid={`card-country-${country.code}`}
    >
      <div
        className="h-40 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://flagcdn.com/w320/${country.flag}.png)`,
        }}
        data-testid={`img-flag-${country.code}`}
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-4 text-primary" data-testid={`text-country-name-${country.code}`}>
          {country.name}
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between pb-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Capital:</span>
            <span className="font-semibold text-sm" data-testid={`text-capital-${country.code}`}>{country.capital}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Population:</span>
            <span className="font-semibold text-sm" data-testid={`text-population-${country.code}`}>{country.population}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Area:</span>
            <span className="font-semibold text-sm" data-testid={`text-area-${country.code}`}>{country.area}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Currency:</span>
            <span className="font-semibold text-sm" data-testid={`text-currency-${country.code}`}>
              {country.currency} ({country.code})
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
