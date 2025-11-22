import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroProps {
  onSearch?: (query: string) => void;
}

export function Hero({ onSearch }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch(e as any);
    }
  };

  return (
    <section
      className="relative py-20 text-white text-center overflow-hidden"
      style={{
        background: `linear-gradient(rgba(26, 58, 143, 0.9), rgba(44, 90, 160, 0.9)), url('https://images.unsplash.com/photo-1580519542036-c47de6196ba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-5">
        <h1 className="text-4xl md:text-5xl font-bold mb-5" data-testid="text-hero-title">
          World Currencies Database
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-8 leading-relaxed" data-testid="text-hero-description">
          Explore detailed information about currencies from around the world. Find currency codes, symbols, and exchange rates for over 150 countries.
        </p>
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search for a currency or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-14 pl-6 pr-32 rounded-full text-base bg-white text-foreground border-0 shadow-lg"
              data-testid="input-search"
            />
            <Button
              type="submit"
              className="absolute right-1.5 top-1.5 h-11 px-6 rounded-full bg-primary hover:bg-accent hover:text-accent-foreground transition-colors"
              data-testid="button-search"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
