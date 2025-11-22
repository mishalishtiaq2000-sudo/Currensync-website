import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hero } from "@/components/Hero";
import { CurrencyCard } from "@/components/CurrencyCard";
import { FeatureCard } from "@/components/FeatureCard";
import { useToast } from "@/hooks/use-toast";
import { Database, Globe, TrendingUp, Shield } from "lucide-react";
import type { Currency } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: currencies = [], isLoading } = useQuery<Currency[]>({
    queryKey: ["/api/currencies", searchQuery],
    queryFn: async () => {
      const url = searchQuery
        ? `/api/currencies?search=${encodeURIComponent(searchQuery)}`
        : "/api/currencies";
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch currencies");
      return response.json();
    },
  });

  const displayCurrencies = searchQuery ? currencies : currencies.slice(0, 6);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      toast({
        title: "Search Results",
        description: `Searching for: ${query}`,
      });
    }
  };

  const features = [
    {
      icon: Database,
      title: "Comprehensive Data",
      description: "Access detailed information about currencies from over 150 countries worldwide.",
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Complete database of world currencies with real-time exchange rates.",
    },
    {
      icon: TrendingUp,
      title: "Live Rates",
      description: "Get up-to-date exchange rates and currency conversion information.",
    },
    {
      icon: Shield,
      title: "Reliable Source",
      description: "Trusted data from official sources ensuring accuracy and reliability.",
    },
  ];

  return (
    <div>
      <Hero onSearch={handleSearch} />

      <section className="container mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-primary" data-testid="text-section-title">
          {searchQuery ? "Search Results" : "Popular Currencies"}
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 bg-card rounded-lg animate-pulse"
                data-testid={`skeleton-currency-${i}`}
              />
            ))}
          </div>
        ) : displayCurrencies.length === 0 ? (
          <div className="text-center py-12" data-testid="text-no-results">
            <p className="text-xl text-muted-foreground mb-4">No currencies found matching "{searchQuery}"</p>
            <button
              onClick={() => setSearchQuery("")}
              className="text-primary hover:underline"
              data-testid="button-clear-search"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayCurrencies.map((currency) => (
              <CurrencyCard
                key={currency.id}
                currency={currency}
                onClick={() =>
                  toast({
                    title: currency.currency,
                    description: `${currency.code} - ${currency.symbol}`,
                  })
                }
              />
            ))}
          </div>
        )}

        {searchQuery && displayCurrencies.length > 0 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setSearchQuery("")}
              className="text-primary hover:underline"
              data-testid="button-clear-search-results"
            >
              Clear search and view popular currencies
            </button>
          </div>
        )}
      </section>

      {!searchQuery && (
        <section className="bg-card py-16 my-12 shadow-sm">
          <div className="container mx-auto px-5">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
