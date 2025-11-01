
import React from 'react';
import { CountryData } from '../types';
import { formatLocalCurrency } from '../constants';
import BedIcon from './icons/BedIcon';
import BurgerIcon from './icons/BurgerIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import CoffeeIcon from './icons/CoffeeIcon';
import PhoneIcon from './icons/PhoneIcon';
import HomeIcon from './icons/HomeIcon';
import GasIcon from './icons/GasIcon';
import TicketIcon from './icons/TicketIcon';
import JeansIcon from './icons/JeansIcon';

const Stat = ({ icon, text }: { icon: React.ReactNode, text: string | React.ReactNode }) => (
  <div className="flex items-start gap-4 py-3 border-b border-slate-200 dark:border-slate-700 last:border-b-0">
    <div className="flex-shrink-0 w-6 h-6 text-cyan-500 dark:text-cyan-400 pt-0.5">{icon}</div>
    <span className="text-sm md:text-base text-slate-600 dark:text-slate-300">{text}</span>
  </div>
);

interface PurchasingPowerDetailsProps {
  country: CountryData;
  userAmountUSD: number;
}

const PurchasingPowerDetails: React.FC<PurchasingPowerDetailsProps> = ({ country, userAmountUSD }) => {
  const totalDailyCostUSD = (country.luxuryHotelNightUSD || 0) + (country.luxuryDailySpendUSD || 0);
  const nightsAffordable = totalDailyCostUSD > 0 ? Math.floor(userAmountUSD / totalDailyCostUSD) : 0;
  
  const bigMacsAffordable = country.bigMacPriceUSD ? Math.floor(userAmountUSD / country.bigMacPriceUSD) : 0;
  const salaryEquivalents = country.avgAnnualSalaryUSD ? (userAmountUSD / country.avgAnnualSalaryUSD) : 0;
  const cappuccinosAffordable = country.cappuccinoPriceUSD ? Math.floor(userAmountUSD / country.cappuccinoPriceUSD) : 0;
  const iphonesAffordable = country.iphonePriceUSD ? Math.floor(userAmountUSD / country.iphonePriceUSD) : 0;
  const rentMonthsAffordable = country.rent1BedCityCenterUSD ? (userAmountUSD / country.rent1BedCityCenterUSD) : 0;
  const gasolineLitersAffordable = country.gasolineLiterUSD ? Math.floor(userAmountUSD / country.gasolineLiterUSD) : 0;
  const movieTicketsAffordable = country.movieTicketUSD ? Math.floor(userAmountUSD / country.movieTicketUSD) : 0;
  const jeansPairsAffordable = country.jeansPriceUSD ? Math.floor(userAmountUSD / country.jeansPriceUSD) : 0;

  const hasDetailedData = totalDailyCostUSD > 0 || bigMacsAffordable > 0 || salaryEquivalents > 0;

  const renderContent = () => {
    if (hasDetailedData) {
      return (
        <>
          {nightsAffordable > 0 && (
            <Stat 
              icon={<BedIcon />} 
              text={<>You can afford <span className="font-bold text-slate-700 dark:text-slate-200">{nightsAffordable}</span> luxury {nightsAffordable === 1 ? 'night' : 'nights'}</>}
            />
          )}
          {bigMacsAffordable > 0 && (
            <Stat 
              icon={<BurgerIcon />} 
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{bigMacsAffordable.toLocaleString()}</span> Big Macs <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.bigMacPriceUSD!, country.currency, false)} each)</span></>}
            />
          )}
          {cappuccinosAffordable > 0 && (
            <Stat 
              icon={<CoffeeIcon />} 
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{cappuccinosAffordable.toLocaleString()}</span> cappuccinos <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.cappuccinoPriceUSD!, country.currency, false)} each)</span></>}
            />
          )}
          {iphonesAffordable > 0 && (
            <Stat 
              icon={<PhoneIcon />} 
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{iphonesAffordable.toLocaleString()}</span> iPhones <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.iphonePriceUSD!, country.currency, false)} each)</span></>}
            />
          )}
          {jeansPairsAffordable > 0 && (
            <Stat
              icon={<JeansIcon />}
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{jeansPairsAffordable.toLocaleString()}</span> pairs of jeans <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.jeansPriceUSD!, country.currency, false)} each)</span></>}
            />
          )}
          {movieTicketsAffordable > 0 && (
            <Stat
              icon={<TicketIcon />}
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{movieTicketsAffordable.toLocaleString()}</span> movie tickets <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.movieTicketUSD!, country.currency, false)} each)</span></>}
            />
          )}
          {gasolineLitersAffordable > 0 && (
            <Stat
              icon={<GasIcon />}
              text={<>You could buy <span className="font-bold text-slate-700 dark:text-slate-200">{gasolineLitersAffordable.toLocaleString()}</span> liters of gasoline <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.gasolineLiterUSD!, country.currency, false)}/L)</span></>}
            />
          )}
          {rentMonthsAffordable > 0 && (
            <Stat 
              icon={<HomeIcon />} 
              text={<>Covers <span className="font-bold text-slate-700 dark:text-slate-200">{rentMonthsAffordable.toFixed(1)}</span> months of rent <span className="text-xs text-slate-400 dark:text-slate-500">(at ~{formatLocalCurrency(country.rent1BedCityCenterUSD!, country.currency, false)}/mo)</span></>}
            />
          )}
          {salaryEquivalents > 0 && (
            <Stat 
              icon={<BriefcaseIcon />} 
              text={<>Worth <span className="font-bold text-slate-700 dark:text-slate-200">{salaryEquivalents.toFixed(1)}</span> years of the average salary</>}
            />
          )}
        </>
      )
    }
    return (
      <div className="text-center py-8">
        <p className="text-slate-600 dark:text-slate-400">Detailed purchasing power data is not yet available for {country.name}.</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center mb-6">
        <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} alt={`${country.name} flag`} width="40" className="mr-4 rounded-sm shadow-lg" />
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{country.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your Purchasing Power</p>
        </div>
      </div>

      <div className="space-y-1">
        {renderContent()}
      </div>
    </div>
  );
}

export default PurchasingPowerDetails;
