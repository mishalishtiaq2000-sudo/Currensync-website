import { Link } from "wouter";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[hsl(218,65%,35%)] to-[hsl(218,55%,45%)] text-white py-12">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 text-xl font-bold mb-5">
              <Globe className="w-6 h-6" />
              <span>WorldCurrencies</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Your comprehensive resource for global currency information, exchange rates, and country data.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <Link 
                  href="/" 
                  data-testid="link-footer-home"
                  className="text-white/80 hover:text-accent transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/currencies" 
                  data-testid="link-footer-currencies"
                  className="text-white/80 hover:text-accent transition-colors duration-300"
                >
                  All Currencies
                </Link>
              </li>
              <li>
                <Link 
                  href="/countries" 
                  data-testid="link-footer-countries"
                  className="text-white/80 hover:text-accent transition-colors duration-300"
                >
                  Countries
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  data-testid="link-footer-about"
                  className="text-white/80 hover:text-accent transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Resources</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-white/80 hover:text-accent transition-colors duration-300">
                  Exchange Rates
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-accent transition-colors duration-300">
                  Currency Converter
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-accent transition-colors duration-300">
                  API Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-accent transition-colors duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Contact</h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5 text-white/80">
                <Mail className="w-4 h-4" />
                <span>info@worldcurrencies.com</span>
              </li>
              <li className="flex items-center gap-2.5 text-white/80">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2.5 text-white/80">
                <MapPin className="w-4 h-4" />
                <span>Global Finance District</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-white/70 text-sm">
          <p>&copy; {new Date().getFullYear()} WorldCurrencies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
