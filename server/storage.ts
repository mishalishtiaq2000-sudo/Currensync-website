import { type Currency, type Country } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllCurrencies(): Promise<Currency[]>;
  getAllCountries(): Promise<Country[]>;
  searchCurrencies(query: string): Promise<Currency[]>;
  searchCountries(query: string): Promise<Country[]>;
}

export class MemStorage implements IStorage {
  private currencies: Map<string, Currency>;
  private countries: Map<string, Country>;

  constructor() {
    this.currencies = new Map();
    this.countries = new Map();
    this.initializeData();
  }

  private initializeData() {
    const currenciesData: Omit<Currency, "id">[] = [
      { country: "United States", currency: "United States Dollar", code: "USD", symbol: "$", rate: 1.00, flag: "us", description: "Official currency of the United States and several other countries." },
      { country: "Eurozone", currency: "Euro", code: "EUR", symbol: "€", rate: 0.92, flag: "eu", description: "Official currency of the Eurozone, used by 19 of the 27 EU member states." },
      { country: "United Kingdom", currency: "British Pound", code: "GBP", symbol: "£", rate: 0.79, flag: "gb", description: "Official currency of the United Kingdom and its territories." },
      { country: "Japan", currency: "Japanese Yen", code: "JPY", symbol: "¥", rate: 149.32, flag: "jp", description: "Official currency of Japan, the third most traded currency in the world." },
      { country: "Canada", currency: "Canadian Dollar", code: "CAD", symbol: "C$", rate: 1.36, flag: "ca", description: "Official currency of Canada, often called the loonie." },
      { country: "Australia", currency: "Australian Dollar", code: "AUD", symbol: "A$", rate: 1.53, flag: "au" },
      { country: "Switzerland", currency: "Swiss Franc", code: "CHF", symbol: "CHF", rate: 0.88, flag: "ch" },
      { country: "China", currency: "Yuan Renminbi", code: "CNY", symbol: "¥", rate: 7.24, flag: "cn" },
      { country: "India", currency: "Indian Rupee", code: "INR", symbol: "₹", rate: 83.12, flag: "in" },
      { country: "Brazil", currency: "Brazilian Real", code: "BRL", symbol: "R$", rate: 4.97, flag: "br" },
      { country: "Russia", currency: "Russian Ruble", code: "RUB", symbol: "₽", rate: 92.50, flag: "ru" },
      { country: "South Korea", currency: "South Korean Won", code: "KRW", symbol: "₩", rate: 1315.20, flag: "kr" },
      { country: "Mexico", currency: "Mexican Peso", code: "MXN", symbol: "$", rate: 17.05, flag: "mx" },
      { country: "South Africa", currency: "Rand", code: "ZAR", symbol: "R", rate: 18.76, flag: "za" },
      { country: "Singapore", currency: "Singapore Dollar", code: "SGD", symbol: "S$", rate: 1.34, flag: "sg" },
      { country: "Hong Kong", currency: "Hong Kong Dollar", code: "HKD", symbol: "HK$", rate: 7.83, flag: "hk" },
      { country: "Norway", currency: "Norwegian Krone", code: "NOK", symbol: "kr", rate: 10.68, flag: "no" },
      { country: "Sweden", currency: "Swedish Krona", code: "SEK", symbol: "kr", rate: 10.45, flag: "se" },
      { country: "Denmark", currency: "Danish Krone", code: "DKK", symbol: "kr", rate: 6.88, flag: "dk" },
      { country: "Poland", currency: "Zloty", code: "PLN", symbol: "zł", rate: 4.02, flag: "pl" },
      { country: "Czech Republic", currency: "Czech Koruna", code: "CZK", symbol: "Kč", rate: 22.56, flag: "cz" },
      { country: "Hungary", currency: "Forint", code: "HUF", symbol: "Ft", rate: 355.80, flag: "hu" },
      { country: "Romania", currency: "Romanian Leu", code: "RON", symbol: "lei", rate: 4.57, flag: "ro" },
      { country: "Bulgaria", currency: "Bulgarian Lev", code: "BGN", symbol: "лв", rate: 1.80, flag: "bg" },
      { country: "Croatia", currency: "Euro", code: "EUR", symbol: "€", rate: 0.92, flag: "hr" },
      { country: "Turkey", currency: "Turkish Lira", code: "TRY", symbol: "₺", rate: 28.95, flag: "tr" },
      { country: "Israel", currency: "New Israeli Shekel", code: "ILS", symbol: "₪", rate: 3.68, flag: "il" },
      { country: "New Zealand", currency: "New Zealand Dollar", code: "NZD", symbol: "NZ$", rate: 1.65, flag: "nz" },
      { country: "Thailand", currency: "Baht", code: "THB", symbol: "฿", rate: 35.68, flag: "th" },
      { country: "Malaysia", currency: "Malaysian Ringgit", code: "MYR", symbol: "RM", rate: 4.67, flag: "my" },
      { country: "Indonesia", currency: "Rupiah", code: "IDR", symbol: "Rp", rate: 15542.50, flag: "id" },
      { country: "Philippines", currency: "Philippine Peso", code: "PHP", symbol: "₱", rate: 56.23, flag: "ph" },
      { country: "Vietnam", currency: "Dong", code: "VND", symbol: "₫", rate: 24350.00, flag: "vn" },
      { country: "Argentina", currency: "Argentine Peso", code: "ARS", symbol: "$", rate: 365.50, flag: "ar" },
      { country: "Chile", currency: "Chilean Peso", code: "CLP", symbol: "$", rate: 892.40, flag: "cl" },
      { country: "Colombia", currency: "Colombian Peso", code: "COP", symbol: "$", rate: 3945.60, flag: "co" },
      { country: "Peru", currency: "Sol", code: "PEN", symbol: "S/", rate: 3.72, flag: "pe" },
      { country: "Egypt", currency: "Egyptian Pound", code: "EGP", symbol: "E£", rate: 30.90, flag: "eg" },
      { country: "Nigeria", currency: "Naira", code: "NGN", symbol: "₦", rate: 770.50, flag: "ng" },
      { country: "Kenya", currency: "Kenyan Shilling", code: "KES", symbol: "KSh", rate: 147.25, flag: "ke" },
      { country: "Pakistan", currency: "Pakistan Rupee", code: "PKR", symbol: "₨", rate: 280.50, flag: "pk" },
      { country: "Bangladesh", currency: "Taka", code: "BDT", symbol: "৳", rate: 109.75, flag: "bd" },
      { country: "Ukraine", currency: "Hryvnia", code: "UAH", symbol: "₴", rate: 36.85, flag: "ua" },
      { country: "Saudi Arabia", currency: "Saudi Riyal", code: "SAR", symbol: "﷼", rate: 3.75, flag: "sa" },
      { country: "United Arab Emirates", currency: "UAE Dirham", code: "AED", symbol: "د.إ", rate: 3.67, flag: "ae" },
      { country: "Qatar", currency: "Qatari Rial", code: "QAR", symbol: "﷼", rate: 3.64, flag: "qa" },
      { country: "Kuwait", currency: "Kuwaiti Dinar", code: "KWD", symbol: "د.ك", rate: 0.31, flag: "kw" },
      { country: "Bahrain", currency: "Bahraini Dinar", code: "BHD", symbol: "د.ب", rate: 0.38, flag: "bh" },
      { country: "Oman", currency: "Omani Rial", code: "OMR", symbol: "﷼", rate: 0.38, flag: "om" },
      { country: "Jordan", currency: "Jordanian Dinar", code: "JOD", symbol: "د.ا", rate: 0.71, flag: "jo" },
      { country: "Lebanon", currency: "Lebanese Pound", code: "LBP", symbol: "ل.ل", rate: 89500.00, flag: "lb" },
      { country: "Iraq", currency: "Iraqi Dinar", code: "IQD", symbol: "ع.د", rate: 1310.00, flag: "iq" },
      { country: "Iran", currency: "Iranian Rial", code: "IRR", symbol: "﷼", rate: 42000.00, flag: "ir" },
      { country: "Afghanistan", currency: "Afghani", code: "AFN", symbol: "؋", rate: 75.50, flag: "af" },
      { country: "Morocco", currency: "Moroccan Dirham", code: "MAD", symbol: "د.م.", rate: 10.12, flag: "ma" },
      { country: "Algeria", currency: "Algerian Dinar", code: "DZD", symbol: "د.ج", rate: 134.75, flag: "dz" },
      { country: "Tunisia", currency: "Tunisian Dinar", code: "TND", symbol: "د.ت", rate: 3.11, flag: "tn" },
      { country: "Libya", currency: "Libyan Dinar", code: "LYD", symbol: "ل.د", rate: 4.82, flag: "ly" },
      { country: "Sudan", currency: "Sudanese Pound", code: "SDG", symbol: "ج.س.", rate: 601.50, flag: "sd" },
      { country: "Ethiopia", currency: "Ethiopian Birr", code: "ETB", symbol: "Br", rate: 56.35, flag: "et" },
      { country: "Ghana", currency: "Ghanaian Cedi", code: "GHS", symbol: "₵", rate: 11.85, flag: "gh" },
      { country: "Tanzania", currency: "Tanzanian Shilling", code: "TZS", symbol: "TSh", rate: 2500.75, flag: "tz" },
      { country: "Uganda", currency: "Ugandan Shilling", code: "UGX", symbol: "USh", rate: 3750.50, flag: "ug" },
      { country: "Rwanda", currency: "Rwandan Franc", code: "RWF", symbol: "Fr", rate: 1285.00, flag: "rw" },
      { country: "Zambia", currency: "Zambian Kwacha", code: "ZMW", symbol: "ZK", rate: 26.75, flag: "zm" },
      { country: "Zimbabwe", currency: "Zimbabwe Dollar", code: "ZWL", symbol: "Z$", rate: 6500.00, flag: "zw" },
      { country: "Botswana", currency: "Pula", code: "BWP", symbol: "P", rate: 13.52, flag: "bw" },
      { country: "Namibia", currency: "Namibian Dollar", code: "NAD", symbol: "$", rate: 18.76, flag: "na" },
      { country: "Mauritius", currency: "Mauritian Rupee", code: "MUR", symbol: "₨", rate: 45.82, flag: "mu" },
      { country: "Seychelles", currency: "Seychellois Rupee", code: "SCR", symbol: "₨", rate: 13.95, flag: "sc" },
      { country: "Sri Lanka", currency: "Sri Lankan Rupee", code: "LKR", symbol: "₨", rate: 322.50, flag: "lk" },
      { country: "Nepal", currency: "Nepalese Rupee", code: "NPR", symbol: "₨", rate: 132.45, flag: "np" },
      { country: "Myanmar", currency: "Kyat", code: "MMK", symbol: "K", rate: 2100.75, flag: "mm" },
      { country: "Cambodia", currency: "Riel", code: "KHR", symbol: "៛", rate: 4105.00, flag: "kh" },
      { country: "Laos", currency: "Lao Kip", code: "LAK", symbol: "₭", rate: 20650.00, flag: "la" },
      { country: "Mongolia", currency: "Mongolian Tögrög", code: "MNT", symbol: "₮", rate: 3430.25, flag: "mn" },
      { country: "Iceland", currency: "Icelandic Króna", code: "ISK", symbol: "kr", rate: 135.60, flag: "is" },
      { country: "Albania", currency: "Albanian Lek", code: "ALL", symbol: "L", rate: 95.80, flag: "al" },
      { country: "Bosnia and Herzegovina", currency: "Convertible Mark", code: "BAM", symbol: "KM", rate: 1.79, flag: "ba" },
      { country: "North Macedonia", currency: "Macedonian Denar", code: "MKD", symbol: "ден", rate: 56.85, flag: "mk" },
      { country: "Montenegro", currency: "Euro", code: "EUR", symbol: "€", rate: 0.92, flag: "me" },
      { country: "Georgia", currency: "Georgian Lari", code: "GEL", symbol: "₾", rate: 2.65, flag: "ge" },
    ];

    const countriesData: Omit<Country, "id">[] = [
      { name: "United States", capital: "Washington, D.C.", population: "331 million", area: "9.8M km²", currency: "US Dollar", code: "USD", flag: "us" },
      { name: "Canada", capital: "Ottawa", population: "38 million", area: "9.98M km²", currency: "Canadian Dollar", code: "CAD", flag: "ca" },
      { name: "United Kingdom", capital: "London", population: "67 million", area: "242,495 km²", currency: "British Pound", code: "GBP", flag: "gb" },
      { name: "Germany", capital: "Berlin", population: "83 million", area: "357,022 km²", currency: "Euro", code: "EUR", flag: "de" },
      { name: "France", capital: "Paris", population: "68 million", area: "643,801 km²", currency: "Euro", code: "EUR", flag: "fr" },
      { name: "Italy", capital: "Rome", population: "60 million", area: "301,340 km²", currency: "Euro", code: "EUR", flag: "it" },
      { name: "Japan", capital: "Tokyo", population: "126 million", area: "377,975 km²", currency: "Yen", code: "JPY", flag: "jp" },
      { name: "Australia", capital: "Canberra", population: "26 million", area: "7.69M km²", currency: "Australian Dollar", code: "AUD", flag: "au" },
      { name: "Brazil", capital: "Brasília", population: "213 million", area: "8.51M km²", currency: "Brazilian Real", code: "BRL", flag: "br" },
      { name: "India", capital: "New Delhi", population: "1.38 billion", area: "3.29M km²", currency: "Indian Rupee", code: "INR", flag: "in" },
      { name: "China", capital: "Beijing", population: "1.4 billion", area: "9.6M km²", currency: "Yuan Renminbi", code: "CNY", flag: "cn" },
      { name: "Russia", capital: "Moscow", population: "144 million", area: "17.1M km²", currency: "Russian Ruble", code: "RUB", flag: "ru" },
      { name: "Mexico", capital: "Mexico City", population: "126 million", area: "1.96M km²", currency: "Mexican Peso", code: "MXN", flag: "mx" },
      { name: "South Africa", capital: "Pretoria", population: "60 million", area: "1.22M km²", currency: "Rand", code: "ZAR", flag: "za" },
      { name: "Egypt", capital: "Cairo", population: "104 million", area: "1.01M km²", currency: "Egyptian Pound", code: "EGP", flag: "eg" },
      { name: "Argentina", capital: "Buenos Aires", population: "45 million", area: "2.78M km²", currency: "Argentine Peso", code: "ARS", flag: "ar" },
      { name: "Spain", capital: "Madrid", population: "47 million", area: "505,990 km²", currency: "Euro", code: "EUR", flag: "es" },
      { name: "Netherlands", capital: "Amsterdam", population: "17 million", area: "41,543 km²", currency: "Euro", code: "EUR", flag: "nl" },
      { name: "Belgium", capital: "Brussels", population: "11 million", area: "30,528 km²", currency: "Euro", code: "EUR", flag: "be" },
      { name: "Switzerland", capital: "Bern", population: "8.7 million", area: "41,277 km²", currency: "Swiss Franc", code: "CHF", flag: "ch" },
      { name: "Austria", capital: "Vienna", population: "9 million", area: "83,879 km²", currency: "Euro", code: "EUR", flag: "at" },
      { name: "Portugal", capital: "Lisbon", population: "10 million", area: "92,212 km²", currency: "Euro", code: "EUR", flag: "pt" },
      { name: "Greece", capital: "Athens", population: "10 million", area: "131,957 km²", currency: "Euro", code: "EUR", flag: "gr" },
      { name: "Ireland", capital: "Dublin", population: "5 million", area: "70,273 km²", currency: "Euro", code: "EUR", flag: "ie" },
      { name: "Finland", capital: "Helsinki", population: "5.5 million", area: "338,424 km²", currency: "Euro", code: "EUR", flag: "fi" },
      { name: "Sweden", capital: "Stockholm", population: "10 million", area: "450,295 km²", currency: "Swedish Krona", code: "SEK", flag: "se" },
      { name: "Norway", capital: "Oslo", population: "5.4 million", area: "385,207 km²", currency: "Norwegian Krone", code: "NOK", flag: "no" },
      { name: "Denmark", capital: "Copenhagen", population: "5.8 million", area: "42,933 km²", currency: "Danish Krone", code: "DKK", flag: "dk" },
      { name: "Poland", capital: "Warsaw", population: "38 million", area: "312,696 km²", currency: "Zloty", code: "PLN", flag: "pl" },
      { name: "Czech Republic", capital: "Prague", population: "10.7 million", area: "78,867 km²", currency: "Czech Koruna", code: "CZK", flag: "cz" },
      { name: "Hungary", capital: "Budapest", population: "9.7 million", area: "93,028 km²", currency: "Forint", code: "HUF", flag: "hu" },
      { name: "Romania", capital: "Bucharest", population: "19 million", area: "238,397 km²", currency: "Romanian Leu", code: "RON", flag: "ro" },
    ];

    currenciesData.forEach((data) => {
      const id = randomUUID();
      this.currencies.set(id, { id, ...data });
    });

    countriesData.forEach((data) => {
      const id = randomUUID();
      this.countries.set(id, { id, ...data });
    });
  }

  async getAllCurrencies(): Promise<Currency[]> {
    return Array.from(this.currencies.values());
  }

  async getAllCountries(): Promise<Country[]> {
    return Array.from(this.countries.values());
  }

  async searchCurrencies(query: string): Promise<Currency[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.currencies.values()).filter(
      (currency) =>
        currency.country.toLowerCase().includes(lowercaseQuery) ||
        currency.currency.toLowerCase().includes(lowercaseQuery) ||
        currency.code.toLowerCase().includes(lowercaseQuery)
    );
  }

  async searchCountries(query: string): Promise<Country[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.countries.values()).filter(
      (country) =>
        country.name.toLowerCase().includes(lowercaseQuery) ||
        country.capital.toLowerCase().includes(lowercaseQuery) ||
        country.currency.toLowerCase().includes(lowercaseQuery) ||
        country.code.toLowerCase().includes(lowercaseQuery)
    );
  }
}

export const storage = new MemStorage();
