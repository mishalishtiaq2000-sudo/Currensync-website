import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CountryCard } from "@/components/CountryCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Country } from "@shared/schema";

const ITEMS_PER_PAGE = 16;

export default function Countries() {
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const { data: countries = [], isLoading } = useQuery<Country[]>({
    queryKey: ["/api/countries"],
  });

  const totalPages = Math.ceil(countries.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCountries = countries.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-5 py-12">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary" data-testid="text-page-title">
        Countries
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="h-96 bg-card rounded-lg animate-pulse"
              data-testid={`skeleton-country-${i}`}
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {currentCountries.map((country) => (
              <CountryCard
                key={country.id}
                country={country}
                onClick={() =>
                  toast({
                    title: country.name,
                    description: `Capital: ${country.capital}`,
                  })
                }
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              data-testid="button-prev-page"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            <div className="flex gap-1">
              {[...Array(Math.min(3, totalPages))].map((_, i) => {
                let pageNumber;
                if (totalPages <= 3) {
                  pageNumber = i + 1;
                } else if (currentPage === 1) {
                  pageNumber = i + 1;
                } else if (currentPage === totalPages) {
                  pageNumber = totalPages - 2 + i;
                } else {
                  pageNumber = currentPage - 1 + i;
                }

                return (
                  <Button
                    key={pageNumber}
                    variant={currentPage === pageNumber ? "default" : "outline"}
                    onClick={() => handlePageChange(pageNumber)}
                    className="min-w-10"
                    data-testid={`button-page-${pageNumber}`}
                  >
                    {pageNumber}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              data-testid="button-next-page"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="text-center mt-6 text-muted-foreground" data-testid="text-pagination-info">
            Showing {startIndex + 1}-{Math.min(endIndex, countries.length)} of {countries.length} countries
          </div>
        </>
      )}
    </div>
  );
}
