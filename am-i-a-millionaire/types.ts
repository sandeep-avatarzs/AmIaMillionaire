
export type Theme = 'light' | 'dark';

export enum Tab {
  MILLIONAIRE = 'MILLIONAIRE',
  LUXURY_TRAVEL = 'LUXURY_TRAVEL',
}

export interface Currency {
  code: string;
  name: string;
}

export interface CountryData {
  name: string;
  code: string;
  currency: string;
  // Detailed economic data is now optional
  millionaireThresholdUSD?: number;
  luxuryHotelNightUSD?: number;
  luxuryDailySpendUSD?: number;
  bigMacPriceUSD?: number;
  avgAnnualSalaryUSD?: number;
  cappuccinoPriceUSD?: number;
  iphonePriceUSD?: number;
  rent1BedCityCenterUSD?: number;
  gasolineLiterUSD?: number;
  movieTicketUSD?: number;
  jeansPriceUSD?: number;
}

export interface ExchangeRates {
  [key: string]: number;
}
