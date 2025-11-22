import { Card } from "@/components/ui/card";
import type { Currency } from "@shared/schema";

interface CurrencyCardProps {
  currency: Currency;
  onClick?: () => void;
}

export function CurrencyCard({ currency, onClick }: CurrencyCardProps) {
  return (
    <Card
      className="overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-card-border"
      onClick={onClick}
      data-testid={`card-currency-${currency.code}`}
    >
      <div
        className="h-32 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://flagcdn.com/w320/${currency.flag}.png)`,
        }}
        data-testid={`img-flag-${currency.code}`}
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-1 text-primary" data-testid={`text-currency-name-${currency.code}`}>
          {currency.currency}
        </h3>
        <p className="text-sm text-muted-foreground mb-2.5" data-testid={`text-currency-code-${currency.code}`}>
          {currency.code} - {currency.symbol}
        </p>
        {currency.description && (
          <p className="text-sm leading-relaxed mb-4" data-testid={`text-currency-description-${currency.code}`}>
            {currency.description}
          </p>
        )}
        <div className="flex justify-between pt-4 border-t border-border">
          <div className="text-center flex-1">
            <div className="text-xs text-muted-foreground mb-1">Code</div>
            <div className="font-semibold" data-testid={`text-code-value-${currency.code}`}>{currency.code}</div>
          </div>
          <div className="text-center flex-1">
            <div className="text-xs text-muted-foreground mb-1">Symbol</div>
            <div className="font-semibold" data-testid={`text-symbol-value-${currency.code}`}>{currency.symbol}</div>
          </div>
          <div className="text-center flex-1">
            <div className="text-xs text-muted-foreground mb-1">Rate</div>
            <div className="font-semibold" data-testid={`text-rate-value-${currency.code}`}>{currency.rate.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
