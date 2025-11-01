import React from 'react';
import { CountryData } from '../types';
import { formatLocalCurrency, formatCurrency } from '../constants';
import SparklesIcon from './icons/SparklesIcon';
import ShareIcon from './icons/ShareIcon';

interface CountryCardProps {
  country: CountryData;
  userAmountUSD: number;
  onCardClick: (country: CountryData) => void;
  showToast: (message: string) => void;
  originalAmount: { amount: string, currency: string };
}

const CountryCard: React.FC<CountryCardProps> = ({ country, userAmountUSD, onCardClick, showToast, originalAmount }) => {
  
  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent modal from opening

    const formattedOriginalAmount = formatCurrency(
      parseFloat(originalAmount.amount),
      originalAmount.currency,
      'en',
      false
    );
    
    const title = `With ${formattedOriginalAmount}, I'm a millionaire in ${country.name}!`;
    const text = `My wealth is equivalent to ${formatLocalCurrency(userAmountUSD, country.currency, true)}. See where you're a millionaire!`;
    
    let baseUrl;
    try {
      // Use the current location if it's a valid URL base.
      new URL(window.location.href);
      baseUrl = window.location.origin + window.location.pathname;
    } catch (error) {
      // Fallback for sandboxed environments where window.location.href is not a valid URL.
      baseUrl = 'https://am-i-a-millionaire.app';
    }

    const shareUrlObject = new URL(baseUrl);
    // Clear any existing search params to avoid conflicts
    shareUrlObject.search = '';
    shareUrlObject.searchParams.set('amount', originalAmount.amount);
    shareUrlObject.searchParams.set('currency', originalAmount.currency);
    const shareUrl = shareUrlObject.toString();

    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: shareUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(`${title} ${text}\n${shareUrl}`);
        showToast('Link copied to clipboard!');
      } catch (error) {
        console.error('Error copying to clipboard:', error);
        showToast('Could not copy link.');
      }
    }
  };

  return (
    <div 
      onClick={() => onCardClick(country)}
      className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-cyan-500/20 dark:hover:shadow-cyan-400/20 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer text-left">
      <div className="flex items-center mb-4">
        <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} alt={`${country.name} flag`} width="40" className="mr-4 rounded-sm shadow-lg" />
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{country.name}</h3>
      </div>
      
      <div>
        <div className="text-sm text-slate-500 dark:text-slate-400">Your Equivalent Wealth</div>
        <div className="flex items-center gap-2">
          <div className="text-3xl font-bold text-slate-800 dark:text-slate-200">
            {formatLocalCurrency(userAmountUSD, country.currency, true)}
          </div>
          <div className="text-cyan-500 dark:text-cyan-400">
              <SparklesIcon/>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
        <span>Click for more info</span>
        <button
          onClick={handleShare}
          title="Share this result"
          aria-label="Share this result"
          className="p-2 rounded-full -m-2 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
        >
          <ShareIcon />
        </button>
      </div>
    </div>
  );
};

export default CountryCard;