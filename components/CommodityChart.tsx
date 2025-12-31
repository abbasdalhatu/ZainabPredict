import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ICommodity, MarketTrend } from '../types';

interface CommodityChartProps {
  commodity: ICommodity;
}

const CommodityChart: React.FC<CommodityChartProps> = ({ commodity }) => {
  const isUp = commodity.trend === MarketTrend.UP;
  const color = isUp ? '#10b981' : '#ef4444'; // Green or Red

  return (
    <div className="h-[300px] w-full bg-white rounded-xl p-4 shadow-sm border border-slate-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{commodity.name} ({commodity.symbol})</h3>
          <p className="text-sm text-slate-500">Intraday Price Movement</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-slate-900">₦{commodity.price.toFixed(2)}</p>
          <p className={`text-sm font-medium ${isUp ? 'text-emerald-600' : 'text-red-600'}`}>
            {isUp ? '+' : ''}₦{commodity.change.toFixed(2)} ({commodity.changePercent}%)
          </p>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={commodity.history}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.1}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 12, fill: '#94a3b8'}}
            minTickGap={30}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 12, fill: '#94a3b8'}}
            tickFormatter={(value) => `₦${value.toFixed(0)}`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
            formatter={(value: number) => [`₦${value.toFixed(2)}`, 'Price']}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CommodityChart;