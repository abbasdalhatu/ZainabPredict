import { ICommodity, MarketAnalysis, TradeSignal } from '../types';

export const analyzeCommodity = (commodity: ICommodity): MarketAnalysis => {
  const prices = commodity.history.map(h => h.value);
  const currentPrice = commodity.price;
  
  // Calculate Simple Moving Average (SMA)
  const sum = prices.reduce((a, b) => a + b, 0);
  const sma = sum / prices.length;

  // Calculate Volatility (Standard Deviation)
  const variance = prices.reduce((a, b) => a + Math.pow(b - sma, 2), 0) / prices.length;
  const stdDev = Math.sqrt(variance);

  // Technical Levels
  const resistance = Math.max(...prices);
  const support = Math.min(...prices);

  let signal: TradeSignal = 'HOLD';
  let confidence = 50;
  let reasoning = "Market is consolidating. No clear trend detected.";

  // Algorithm Logic
  const percentAboveSMA = ((currentPrice - sma) / sma) * 100;

  if (percentAboveSMA > 2.0) {
    signal = 'STRONG_BUY';
    confidence = 85 + Math.random() * 10;
    reasoning = `Price broke out above moving average by ${percentAboveSMA.toFixed(1)}%. Strong momentum detected.`;
  } else if (percentAboveSMA > 0.5) {
    signal = 'BUY';
    confidence = 65 + Math.random() * 10;
    reasoning = `Trading above average price (₦${sma.toFixed(0)}). Bullish trend forming.`;
  } else if (percentAboveSMA < -2.0) {
    signal = 'STRONG_SELL';
    confidence = 85 + Math.random() * 10;
    reasoning = `Price collapsed below moving average by ${Math.abs(percentAboveSMA).toFixed(1)}%. High downside risk.`;
  } else if (percentAboveSMA < -0.5) {
    signal = 'SELL';
    confidence = 65 + Math.random() * 10;
    reasoning = `Trading below average price (₦${sma.toFixed(0)}). Bearish pressure increasing.`;
  } else {
    // Within 0.5% of SMA
    confidence = 40 + Math.random() * 10;
    reasoning = `Price is hovering near equilibrium (₦${sma.toFixed(0)}). Wait for breakout.`;
  }

  // Adjust for volatility
  if (stdDev < (sma * 0.01)) {
    reasoning += " Volatility is low, expecting a move soon.";
  }

  return {
    signal,
    confidence: Math.min(Math.round(confidence), 99),
    reasoning,
    supportLevel: support,
    resistanceLevel: resistance
  };
};

export const getSignalColor = (signal: TradeSignal): string => {
  switch (signal) {
    case 'STRONG_BUY': return 'bg-emerald-600 text-white';
    case 'BUY': return 'bg-emerald-100 text-emerald-700';
    case 'STRONG_SELL': return 'bg-red-600 text-white';
    case 'SELL': return 'bg-red-100 text-red-700';
    default: return 'bg-slate-100 text-slate-700';
  }
};