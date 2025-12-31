export enum MarketTrend {
  UP = 'UP',
  DOWN = 'DOWN',
  STABLE = 'STABLE'
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  MARKET = 'MARKET',
  INTELLIGENCE = 'INTELLIGENCE', // AI Chat/Search
  PORTFOLIO = 'PORTFOLIO',
  ADMIN = 'ADMIN' // New Admin View
}

export type TradeSignal = 'STRONG_BUY' | 'BUY' | 'HOLD' | 'SELL' | 'STRONG_SELL';

export interface MarketAnalysis {
  signal: TradeSignal;
  confidence: number; // 0-100
  reasoning: string;
  supportLevel: number;
  resistanceLevel: number;
}

export interface ICommodity {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  category: string; // Changed to string to allow dynamic categories
  history: { time: string; value: number }[];
  trend: MarketTrend;
}

export interface IPortfolioItem {
  commodityId: string;
  quantity: number; // in contracts/units
  avgEntryPrice: number;
}

export interface IChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  sources?: { title: string; uri: string }[];
}

export interface INewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  time: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  relatedCommodityId?: string;
}

// Global prediction variables configurable by Admin
export interface IPredictionConfig {
  sensitivity: 'Low' | 'Medium' | 'High';
  volatilityThreshold: number;
  movingAveragePeriod: number;
}