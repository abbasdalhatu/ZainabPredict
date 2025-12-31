import React, { useState } from 'react';
import { Plus, Trash2, Settings, Save, AlertTriangle } from 'lucide-react';
import { ICommodity, IPredictionConfig, MarketTrend } from '../types';

interface AdminPanelProps {
  commodities: ICommodity[];
  onAddCommodity: (c: ICommodity) => void;
  onRemoveCommodity: (id: string) => void;
  config: IPredictionConfig;
  onUpdateConfig: (c: IPredictionConfig) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  commodities, 
  onAddCommodity, 
  onRemoveCommodity,
  config,
  onUpdateConfig
}) => {
  const [newCommodity, setNewCommodity] = useState({
    name: '',
    symbol: '',
    price: '',
    category: 'Spices'
  });

  const handleAdd = () => {
    if (!newCommodity.name || !newCommodity.symbol || !newCommodity.price) return;

    const priceVal = parseFloat(newCommodity.price);
    
    const commodity: ICommodity = {
      id: Date.now().toString(),
      name: newCommodity.name,
      symbol: newCommodity.symbol.toUpperCase(),
      price: priceVal,
      category: newCommodity.category,
      change: 0,
      changePercent: 0,
      trend: MarketTrend.STABLE,
      history: Array.from({ length: 20 }, (_, i) => ({ 
        time: `${i}:00`, 
        value: priceVal + (Math.random() * (priceVal * 0.05)) - (priceVal * 0.025) 
      }))
    };

    onAddCommodity(commodity);
    setNewCommodity({ name: '', symbol: '', price: '', category: 'Spices' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* SECTION 1: PREDICTION VARIABLES */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <Settings className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800">ZainabPredict Variables</h3>
                <p className="text-sm text-slate-500">Configure algorithmic sensitivity</p>
            </div>
        </div>

        <div className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Algorithm Sensitivity</label>
                <div className="grid grid-cols-3 gap-3">
                    {['Low', 'Medium', 'High'].map((level) => (
                        <button
                            key={level}
                            onClick={() => onUpdateConfig({ ...config, sensitivity: level as any })}
                            className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                                config.sensitivity === level 
                                ? 'bg-indigo-600 text-white shadow-md' 
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            {level}
                        </button>
                    ))}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                    Controls how aggressively the prediction engine generates BUY/SELL signals based on market movements.
                </p>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Volatility Threshold (%)</label>
                <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    step="0.5"
                    value={config.volatilityThreshold}
                    onChange={(e) => onUpdateConfig({ ...config, volatilityThreshold: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Conservative (1%)</span>
                    <span className="font-bold text-indigo-600">{config.volatilityThreshold}%</span>
                    <span>Aggressive (10%)</span>
                </div>
            </div>
        </div>
      </div>

      {/* SECTION 2: COMMODITY MANAGEMENT */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="bg-green-100 p-2 rounded-lg text-green-700">
                <Plus className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800">Manage Commodities</h3>
                <p className="text-sm text-slate-500">Add or remove market assets</p>
            </div>
        </div>

        {/* Add Form */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6">
            <h4 className="text-sm font-bold text-slate-700 mb-3">Add New Asset</h4>
            <div className="grid grid-cols-2 gap-3 mb-3">
                <input 
                    type="text" 
                    placeholder="Name (e.g. Ginger)" 
                    value={newCommodity.name}
                    onChange={e => setNewCommodity({...newCommodity, name: e.target.value})}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input 
                    type="text" 
                    placeholder="Symbol (e.g. SGNG)" 
                    value={newCommodity.symbol}
                    onChange={e => setNewCommodity({...newCommodity, symbol: e.target.value})}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 uppercase"
                />
                <input 
                    type="number" 
                    placeholder="Price (₦)" 
                    value={newCommodity.price}
                    onChange={e => setNewCommodity({...newCommodity, price: e.target.value})}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input 
                    type="text" 
                    placeholder="Category" 
                    value={newCommodity.category}
                    onChange={e => setNewCommodity({...newCommodity, category: e.target.value})}
                    className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>
            <button 
                onClick={handleAdd}
                className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
                <Plus className="w-4 h-4" /> Add to Watchlist
            </button>
        </div>

        {/* List */}
        <div className="max-h-[300px] overflow-y-auto custom-scrollbar space-y-2">
            {commodities.map(c => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg hover:shadow-sm transition-shadow">
                    <div>
                        <p className="font-bold text-slate-800 text-sm">{c.name}</p>
                        <p className="text-xs text-slate-400">{c.symbol} • ₦{c.price.toFixed(2)}</p>
                    </div>
                    <button 
                        onClick={() => onRemoveCommodity(c.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove Commodity"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;