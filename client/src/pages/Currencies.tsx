import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Currency } from "@shared/schema";

const ITEMS_PER_PAGE = 20;

export default function Currencies() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data: currencies = [], isLoading } = useQuery<Currency[]>({
    queryKey: ["/api/currencies"],
  });

  const totalPages = Math.ceil(currencies.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCurrencies = currencies.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-5 py-12">
      <h1 className="text-4xl font-bold text-center mb-8 text-primary" data-testid="text-page-title">
        All Currencies
      </h1>

      <div className="bg-card rounded-lg shadow-sm overflow-hidden border border-card-border">
        {isLoading ? (
          <div className="p-8">
            <div className="h-96 bg-muted rounded animate-pulse" data-testid="skeleton-table" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground font-semibold">
                      Country
                    </TableHead>
                    <TableHead className="text-primary-foreground font-semibold">
                      Currency
                    </TableHead>
                    <TableHead className="text-primary-foreground font-semibold">
                      Code
                    </TableHead>
                    <TableHead className="text-primary-foreground font-semibold">
                      Symbol
                    </TableHead>
                    <TableHead className="text-primary-foreground font-semibold">
                      Rate
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentCurrencies.map((currency) => (
                    <TableRow
                      key={currency.id}
                      className="hover:bg-muted/50"
                      data-testid={`row-currency-${currency.code}`}
                    >
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={`https://flagcdn.com/w40/${currency.flag}.png`}
                            alt={`${currency.country} flag`}
                            className="w-8 h-5 object-cover rounded-sm"
                            data-testid={`img-flag-table-${currency.code}`}
                          />
                          <span data-testid={`text-country-${currency.code}`}>{currency.country}</span>
                        </div>
                      </TableCell>
                      <TableCell data-testid={`text-currency-${currency.code}`}>{currency.currency}</TableCell>
                      <TableCell data-testid={`text-code-${currency.code}`}>{currency.code}</TableCell>
                      <TableCell data-testid={`text-symbol-${currency.code}`}>{currency.symbol}</TableCell>
                      <TableCell data-testid={`text-rate-${currency.code}`}>{currency.rate.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-center gap-2 p-6 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                data-testid="button-prev-page"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>

              <div className="flex gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  let pageNumber;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (currentPage <= 3) {
                    pageNumber = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = currentPage - 2 + i;
                  }

                  return (
                    <Button
                      key={pageNumber}
                      variant={currentPage === pageNumber ? "default" : "outline"}
                      size="sm"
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
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                data-testid="button-next-page"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="text-center mt-6 text-muted-foreground" data-testid="text-pagination-info">
        Showing {startIndex + 1}-{Math.min(endIndex, currencies.length)} of {currencies.length} currencies
      </div>
    </div>
  );
}
