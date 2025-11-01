import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Currency, CountryData } from '../types';

interface SearchableCurrencyDropdownProps {
  selectedCurrency: string;
  setSelectedCurrency: (currency: string) => void;
  currencies: Currency[];
  countries: CountryData[];
}

const SearchableCurrencyDropdown: React.FC<SearchableCurrencyDropdownProps> = ({
  selectedCurrency,
  setSelectedCurrency,
  currencies,
  countries,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currencyToCountryCodeMap = useMemo(() => {
    const map = new Map<string, string>();
    const priority: { [key: string]: string } = {
      'USD': 'us', 'EUR': 'eu', 'JPY': 'jp', 'GBP': 'gb', 'INR': 'in', 'CNY': 'cn', 'AUD': 'au', 'CAD': 'ca', 'CHF': 'ch'
    };
    // Prioritize major currencies
     for (const code in priority) {
        map.set(code, priority[code]);
    }
    // Map other currencies to the first country found using it
    for (const country of countries) {
        if (!map.has(country.currency)) {
            map.set(country.currency, country.code);
        }
    }
    return map;
  }, [countries]);

  const currencyToCountriesMap = useMemo(() => {
    const map = new Map<string, string[]>();
    countries.forEach(country => {
      const existingCountries = map.get(country.currency) || [];
      map.set(country.currency, [...existingCountries, country.name]);
    });
    return map;
  }, [countries]);

  const filteredCurrencies = useMemo(() => {
    if (!searchTerm) {
      return currencies;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return currencies.filter(currency => {
      const countryNames = currencyToCountriesMap.get(currency.code)?.join(' ').toLowerCase() || '';
      return (
        currency.code.toLowerCase().includes(lowercasedFilter) ||
        currency.name.toLowerCase().includes(lowercasedFilter) ||
        countryNames.includes(lowercasedFilter)
      );
    });
  }, [searchTerm, currencies, currencyToCountriesMap]);

  const selectedCurrencyInfo = useMemo(() => {
    const currency = currencies.find(c => c.code === selectedCurrency);
    if (!currency) return { name: 'Unknown', code: 'UNK', countryCode: undefined };
    const countryCode = currencyToCountryCodeMap.get(currency.code);
    return { ...currency, countryCode };
  }, [selectedCurrency, currencies, currencyToCountryCodeMap]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectCurrency = (currencyCode: string) => {
    setSelectedCurrency(currencyCode);
    setIsOpen(false);
    setSearchTerm('');
  };

  const Flag = ({ code }: { code?: string }) => {
    if (!code) return <div className="w-5 h-auto" />; // Placeholder for spacing
    const flagCode = code.toLowerCase() === 'eu' ? 'european_union' : code;
    return <img src={`https://flagcdn.com/w20/${flagCode.toLowerCase()}.png`} alt="" width="20" className="rounded-sm shadow-md" />;
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left rounded-lg bg-white/50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 flex justify-between items-center"
      >
        <span className="flex items-center gap-3">
          <Flag code={selectedCurrencyInfo.countryCode} />
          {selectedCurrencyInfo.code}
        </span>
        <svg className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </button>

      {isOpen && (
        <div className="absolute z-40 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          <div className="p-2">
            <input
              type="text"
              autoFocus
              placeholder="Search currency or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500"
            />
          </div>
          <ul role="listbox">
            {filteredCurrencies.map(currency => (
              <li
                key={currency.code}
                onClick={() => handleSelectCurrency(currency.code)}
                className={`px-4 py-2 cursor-pointer hover:bg-cyan-50 dark:hover:bg-slate-700 flex items-center gap-3 ${selectedCurrency === currency.code ? 'font-bold bg-cyan-100 dark:bg-slate-600' : ''}`}
                role="option"
                aria-selected={selectedCurrency === currency.code}
              >
                <Flag code={currencyToCountryCodeMap.get(currency.code)} />
                <span>{currency.code} - {currency.name}</span>
              </li>
            ))}
            {filteredCurrencies.length === 0 && (
              <li className="px-4 py-2 text-slate-500">No results found.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchableCurrencyDropdown;
