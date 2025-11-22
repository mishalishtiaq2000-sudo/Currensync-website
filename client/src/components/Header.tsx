import { Link, useLocation } from "wouter";
import { Globe } from "lucide-react";

export function Header() {
  const [location] = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/currencies", label: "Currencies" },
    { path: "/countries", label: "Countries" },
    { path: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-br from-[hsl(218,65%,35%)] to-[hsl(218,55%,45%)] text-white shadow-lg">
      <div className="container mx-auto px-5">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center py-5">
          <Link href="/" data-testid="link-home">
            <span className="flex items-center gap-2.5 text-2xl font-bold cursor-pointer hover-elevate rounded-md px-3 py-2 -mx-3">
              <Globe className="w-8 h-8" data-testid="icon-globe" />
              <span data-testid="text-logo">WorldCurrencies</span>
            </span>
          </Link>
          <nav className="mt-5 md:mt-0">
            <ul className="flex flex-wrap justify-center md:justify-end gap-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    href={link.path} 
                    data-testid={`link-${link.label.toLowerCase()}`}
                    className={`
                      block px-4 py-2 rounded font-medium transition-all duration-300
                      hover-elevate active-elevate-2
                      ${
                        location === link.path
                          ? "bg-white/10 text-accent"
                          : "text-white"
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
