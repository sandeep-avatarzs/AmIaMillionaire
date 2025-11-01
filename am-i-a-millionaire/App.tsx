
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import CountryCard from './components/CountryCard';
import Modal from './components/Modal';
import PurchasingPowerDetails from './components/PurchasingPowerDetails';
import Footer from './components/Footer';
import TermsPage from './components/TermsPage';
import Toast from './components/Toast';
import SeoContent from './components/SeoContent';
import SpinnerIcon from './components/icons/SpinnerIcon';
import { CURRENCIES, COUNTRIES, EXCHANGE_RATES } from './constants';
import { Theme, CountryData } from './types';

type SortByType = 'wealth' | 'cost' | 'name';
type Page = 'home' | 'terms';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  // Live input state
  const [amount, setAmount] = useState<string>('5000');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  
  // State for calculation, initialized to show results on first load
  const [submittedData, setSubmittedData] = useState({ amount: '5000', currency: 'USD' });
  const [isLoading, setIsLoading] = useState(false);
  
  const [sortBy, setSortBy] = useState<SortByType>('cost');
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleCalculate = () => {
    setIsLoading(true);
    // Short delay to make the refresh feel more tangible
    setTimeout(() => {
      setSubmittedData({ amount, currency: selectedCurrency });
      setIsLoading(false);
    }, 300);
  };
  
  const userAmountUSD = useMemo(() => {
    const numericAmount = parseFloat(submittedData.amount) || 0;
    const rate = EXCHANGE_RATES[submittedData.currency];
    return numericAmount / rate;
  }, [submittedData]);

  const displayedCountries = useMemo(() => {
    if (!submittedData.amount || parseFloat(submittedData.amount) <= 0) {
      return [];
    }
    
    const millionaireCountries = COUNTRIES.filter(country => {
      const rate = EXCHANGE_RATES[country.currency];
      if (!rate) return false;
      const userAmountInLocalCurrency = userAmountUSD * rate;
      return userAmountInLocalCurrency >= 1_000_000;
    });

    return millionaireCountries.sort((a, b) => {
      switch (sortBy) {
        case 'cost':
          const costA = (a.luxuryHotelNightUSD || 0) + (a.luxuryDailySpendUSD || 0);
          const costB = (b.luxuryHotelNightUSD || 0) + (b.luxuryDailySpendUSD || 0);
          if (costA === 0 && costB > 0) return 1; // Push countries without data to the bottom
          if (costB === 0 && costA > 0) return -1;
          return costA - costB;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'wealth':
        default:
          const amountA = userAmountUSD * (EXCHANGE_RATES[a.currency] || 0);
          const amountB = userAmountUSD * (EXCHANGE_RATES[b.currency] || 0);
          return amountB - amountA;
      }
    });
  }, [userAmountUSD, submittedData, sortBy]);

  const handleCardClick = (country: CountryData) => {
    setSelectedCountry(country);
    
    if (typeof (window as any).confetti === 'function') {
      (window as any).confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
  };
  
  const hasSubmitted = submittedData.amount && parseFloat(submittedData.amount) > 0;

  const renderContent = () => {
    if (!hasSubmitted) {
      return (
         <div className="text-center py-16 px-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl max-w-lg mx-auto">
            <p className="text-2xl font-semibold text-slate-700 dark:text-slate-300">See where your money goes furthest.</p>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Enter an amount and click the button to begin.</p>
          </div>
      )
    }
    if (displayedCountries.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displayedCountries.map((country, index) => (
            <div key={country.code} style={{ animationDelay: `${index * 100}ms` }} className="animate-fadeIn">
              <CountryCard 
                country={country} 
                userAmountUSD={userAmountUSD} 
                onCardClick={handleCardClick}
                showToast={showToast}
                originalAmount={submittedData}
              />
            </div>
          ))}
        </div>
      )
    }
    return (
      <div className="text-center py-16 px-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl max-w-lg mx-auto">
        <p className="text-2xl font-semibold text-slate-700 dark:text-slate-300">No millionaire destinations found.</p>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Try entering a larger amount to see where you're a millionaire.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300 flex flex-col">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10 dark:opacity-20" 
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1502920514358-195b6b3a4a49?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      ></div>

      {currentPage === 'terms' ? (
        <TermsPage onBack={() => setCurrentPage('home')} />
      ) : (
        <div className="relative z-10 flex-grow flex flex-col">
          <Header theme={theme} toggleTheme={toggleTheme} />
          <main className="container mx-auto px-4 pt-24 pb-8 md:pt-28 md:pb-12 flex-grow">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white pb-2">
                IN WHICH COUNTRY AM I A MILLIONAIRE?
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
                Enter your net worth to see where you're a local currency millionaire.
              </p>
            </div>

            <div className="relative z-30 max-w-3xl mx-auto bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
              <InputSection
                amount={amount}
                setAmount={setAmount}
                selectedCurrency={selectedCurrency}
                setSelectedCurrency={setSelectedCurrency}
                currencies={CURRENCIES}
                countries={COUNTRIES}
                onCalculate={handleCalculate}
                isLoading={isLoading}
              />
            </div>
            
            <div className="mt-12">
              {hasSubmitted && !isLoading && displayedCountries.length > 0 && (
                <div className="flex justify-between items-center mb-8 px-2">
                  <h2 className="text-2xl md:text-3xl font-bold">
                    {`You're a millionaire in ${displayedCountries.length} countries!`}
                  </h2>
                  <div className="flex items-center gap-2">
                    <label htmlFor="sort" className="text-sm font-medium text-slate-600 dark:text-slate-400">Sort by:</label>
                    <select 
                      id="sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortByType)}
                      className="bg-white/50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-md py-1.5 px-2 text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                    >
                      <option value="cost">Lowest Luxury Cost</option>
                      <option value="wealth">Highest Wealth</option>
                      <option value="name">Name (A-Z)</option>
                    </select>
                  </div>
                </div>
              )}
              {isLoading ? (
                <div className="flex justify-center items-center py-20">
                  <SpinnerIcon />
                </div>
              ) : renderContent()}
            </div>
            
            {hasSubmitted && !isLoading && <SeoContent />}
            
          </main>
          <Footer onNavigateToTerms={() => setCurrentPage('terms')} />
        </div>
      )}
      
      {selectedCountry && (
        <Modal isOpen={!!selectedCountry} onClose={() => setSelectedCountry(null)}>
          <PurchasingPowerDetails 
            country={selectedCountry} 
            userAmountUSD={userAmountUSD} 
          />
        </Modal>
      )}

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default App;