import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ICommodity, MarketTrend } from '../types';
import { analyzeCommodity, getSignalColor } from '../utils/marketAnalysis';

interface MarketTableProps {
  commodities: ICommodity[];
  onSelect: (c: ICommodity) => void;
  selectedId?: string;
}

const MarketTable: React.FC<MarketTableProps> = ({ commodities, onSelect, selectedId }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 font-medium text-slate-500 uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4">Commodity</th>
              <th className="px-6 py-4 text-right">Price (₦)</th>
              <th className="px-6 py-4 text-right">Change</th>
              <th className="px-6 py-4 text-center">Prediction</th>
              <th className="px-6 py-4">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {commodities.map((item) => {
              const isUp = item.trend === MarketTrend.UP;
              const isDown = item.trend === MarketTrend.DOWN;
              const isSelected = item.id === selectedId;
              const analysis = analyzeCommodity(item);
              const signalClass = getSignalColor(analysis.signal);

              return (
                <tr 
                  key={item.id} 
                  onClick={() => onSelect(item)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 ${isSelected ? 'bg-green-50/50' : ''}`}
                >
                  <td className="px-6 py-4 font-medium text-slate-900">
                    <div className="flex items-center gap-3">
                        <div className={`w-1 h-8 rounded-full ${isSelected ? 'bg-green-600' : 'bg-transparent'}`}></div>
                        <div>
                            <div>{item.name}</div>
                            <div className="text-xs text-slate-400">{item.symbol}</div>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-mono">₦{item.price.toFixed(2)}</td>
                  <td className={`px-6 py-4 text-right font-mono ${isUp ? 'text-emerald-600' : isDown ? 'text-red-600' : 'text-slate-500'}`}>
                    {item.change > 0 ? '+' : ''}{item.change.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 flex justify-center">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold tracking-wide uppercase ${signalClass}`}>
                        {analysis.signal.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {item.category}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketTable;