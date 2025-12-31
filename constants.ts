import { ICommodity, MarketTrend, INewsItem } from './types';

// Prices estimated in NGN per Kg for display simplicity
export const INITIAL_COMMODITIES: ICommodity[] = [
  {
    id: '1',
    symbol: 'SMAZ',
    name: 'Maize',
    price: 585.50,
    change: 12.00,
    changePercent: 2.09,
    category: 'Grains',
    trend: MarketTrend.UP,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 570 + Math.random() * 20 }))
  },
  {
    id: '2',
    symbol: 'SSBN',
    name: 'Soybean',
    price: 820.00,
    change: -5.50,
    changePercent: -0.67,
    category: 'Legumes',
    trend: MarketTrend.DOWN,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 815 + Math.random() * 15 }))
  },
  {
    id: '3',
    symbol: 'SPRL',
    name: 'Paddy Rice',
    price: 750.25,
    change: 8.75,
    changePercent: 1.18,
    category: 'Grains',
    trend: MarketTrend.UP,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 740 + Math.random() * 20 }))
  },
  {
    id: '4',
    symbol: 'SSGM',
    name: 'Sorghum',
    price: 495.00,
    change: 2.10,
    changePercent: 0.43,
    category: 'Grains',
    trend: MarketTrend.STABLE,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 490 + Math.random() * 10 }))
  },
  {
    id: '5',
    symbol: 'SCOC',
    name: 'Cocoa',
    price: 12500.00,
    change: 150.00,
    changePercent: 1.21,
    category: 'Export Crops',
    trend: MarketTrend.UP,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 12400 + Math.random() * 300 }))
  },
  {
    id: '6',
    symbol: 'SSSM',
    name: 'Sesame',
    price: 2100.50,
    change: -15.25,
    changePercent: -0.72,
    category: 'Export Crops',
    trend: MarketTrend.DOWN,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 2100 + Math.random() * 50 }))
  },
  // New Commodities requested
  {
    id: '7',
    symbol: 'SGNG',
    name: 'Dried Ginger',
    price: 3400.00,
    change: 45.00,
    changePercent: 1.34,
    category: 'Spices',
    trend: MarketTrend.UP,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 3350 + Math.random() * 100 }))
  },
  {
    id: '8',
    symbol: 'SHIB',
    name: 'Hibiscus',
    price: 1850.00,
    change: -20.00,
    changePercent: -1.07,
    category: 'Flowers',
    trend: MarketTrend.DOWN,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 1850 + Math.random() * 50 }))
  },
  {
    id: '9',
    symbol: 'SCHL',
    name: 'Dried Chili',
    price: 2900.00,
    change: 0.00,
    changePercent: 0.00,
    category: 'Spices',
    trend: MarketTrend.STABLE,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 2900 + Math.random() * 20 }))
  }
];

export const MOCK_NEWS: INewsItem[] = [
  {
    id: 'n1',
    headline: "Kano Markets Report Surplus in Maize Arrivals",
    summary: "Dawanau International Grains Market sees a 15% increase in truck arrivals from Kaduna and Katsina axes, stabilizing prices.",
    source: "Market Intelligence NG",
    time: "2h ago",
    sentiment: 'Positive',
    relatedCommodityId: '1'
  },
  {
    id: 'n2',
    headline: "Flooding in Benue Threatens Rice Harvest",
    summary: "Rising water levels in the Middle Belt region raise concerns for the upcoming paddy rice harvest season.",
    source: "AgroNigeria",
    time: "4h ago",
    sentiment: 'Negative',
    relatedCommodityId: '3'
  },
  {
    id: 'n3',
    headline: "Cocoa Exports Surge at Apapa Port",
    summary: "Increased demand from European markets drives local cocoa prices to a 3-month high despite logistics challenges.",
    source: "Lagos Commodities Wire",
    time: "6h ago",
    sentiment: 'Positive',
    relatedCommodityId: '5'
  }
];