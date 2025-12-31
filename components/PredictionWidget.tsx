import React, { useMemo } from 'react';
import { BrainCircuit, TrendingUp, TrendingDown, Minus, Target, ShieldAlert, Settings2 } from 'lucide-react';
import { ICommodity, IPredictionConfig } from '../types';
import { analyzeCommodity } from '../utils/marketAnalysis';

interface PredictionWidgetProps {
  commodity: ICommodity;
  onAskAI: (query: string) => void;
  config?: IPredictionConfig;
}

const PredictionWidget: React.FC<PredictionWidgetProps> = ({ commodity, onAskAI, config }) => {
  const analysis = useMemo(() => analyzeCommodity(commodity), [commodity, config]);

  const SignalIcon = () => {
    if (analysis.signal.includes('BUY')) return <TrendingUp className="w-8 h-8" />;
    if (analysis.signal.includes('SELL')) return <TrendingDown className="w-8 h-8" />;
    return <Minus className="w-8 h-8" />;
  };

  const scoreColor = analysis.confidence > 75 ? 'text-emerald-600' : analysis.confidence > 50 ? 'text-blue-600' : 'text-slate-500';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <BrainCircuit className="w-32 h-32" />
      </div>
      
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 relative z-10">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-indigo-600" />
          ZainabPredict™
        </h3>
        <div className="flex items-center gap-2">
             {config && (
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                    Mode: {config.sensitivity}
                </span>
             )}
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Algorithmic Engine</span>
        </div>
      </div>
      
      <div className="p-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          
          {/* Signal Badge */}
          <div className={`flex flex-col items-center justify-center w-32 h-32 rounded-full border-4 border-double shadow-lg transform hover:scale-105 transition-transform ${
             analysis.signal.includes('BUY') ? 'border-emerald-100 bg-emerald-50' : 
             analysis.signal.includes('SELL') ? 'border-red-100 bg-red-50' : 'border-slate-100 bg-slate-50'
          }`}>
            <div className={`mb-1 ${
               analysis.signal.includes('BUY') ? 'text-emerald-600' : 
               analysis.signal.includes('SELL') ? 'text-red-600' : 'text-slate-600'
            }`}>
              <SignalIcon />
            </div>
            <span className="text-sm font-bold text-slate-900">{analysis.signal.replace('_', ' ')}</span>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-4 w-full">
            <div>
              <div className="flex justify-between items-end mb-1">
                <span className="text-xs font-semibold text-slate-500 uppercase">Confidence Score</span>
                <span className={`text-xl font-bold ${scoreColor}`}>{analysis.confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                     analysis.signal.includes('BUY') ? 'bg-emerald-500' : 
                     analysis.signal.includes('SELL') ? 'bg-red-500' : 'bg-slate-400'
                  }`}
                  style={{ width: `${analysis.confidence}%` }}
                ></div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="font-semibold text-indigo-900">Analysis: </span>
              {analysis.reasoning}
            </p>

            <div className="grid grid-cols-2 gap-4">
               <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldAlert className="w-4 h-4 text-orange-500" />
                  Support: <span className="font-mono font-medium text-slate-700">₦{analysis.supportLevel.toFixed(0)}</span>
               </div>
               <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Target className="w-4 h-4 text-blue-500" />
                  Resistance: <span className="font-mono font-medium text-slate-700">₦{analysis.resistanceLevel.toFixed(0)}</span>
               </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onAskAI(`Explain the technical analysis for ${commodity.name} in detail.`)}
          className="mt-6 w-full py-2.5 rounded-lg border border-indigo-200 text-indigo-600 text-sm font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
        >
          <BrainCircuit className="w-4 h-4" />
          Ask AI for Deep Dive
        </button>
      </div>
    </div>
  );
};

export default PredictionWidget;