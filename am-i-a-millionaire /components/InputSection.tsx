
import React, { useMemo } from 'react';
import { Currency, CountryData } from '../types';
import SearchableCurrencyDropdown from './SearchableCurrencyDropdown';

interface InputSectionProps {
  amount: string;
  setAmount: (amount: string) => void;
  selectedCurrency: string;
  setSelectedCurrency: (currency: string) => void;
  currencies: Currency[];
  countries: CountryData[];
  onCalculate: () => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({
  amount,
  setAmount,
  selectedCurrency,
  setSelectedCurrency,
  currencies,
  countries,
  onCalculate,
  isLoading,
}) => {
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const rawValue = value.replace(/,/g, '');
    if (/^\d*\.?\d*$/.test(rawValue)) {
      setAmount(rawValue);
    }
  };

  const formattedValue = useMemo(() => {
    if (!amount) return '';
    const parts = amount.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }, [amount]);


  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Amount
          </label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            value={formattedValue}
            onChange={handleAmountChange}
            placeholder="e.g., 500,000"
            className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
          />
        </div>
        <div>
          <label htmlFor="currency" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Currency
          </label>
          <SearchableCurrencyDropdown
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            currencies={currencies}
            countries={countries}
          />
        </div>
      </div>
      <div className="mt-6">
        <button
          onClick={onCalculate}
          disabled={isLoading}
          className="w-full py-3 px-6 bg-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-600 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:focus:ring-cyan-800 disabled:bg-cyan-700 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Calculating...
            </>
          ) : (
            'WHERE AM I A MILLIONAIRE?'
          )}
        </button>
      </div>
    </div>
  );
};

export default InputSection;