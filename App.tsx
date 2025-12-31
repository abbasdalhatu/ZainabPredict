import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, BarChart2, Radio, Briefcase, Bell, Search, Menu, X, ShieldCheck } from 'lucide-react';
import MarketTable from './components/MarketTable';
import CommodityChart from './components/CommodityChart';
import AICopilot from './components/AICopilot';
import PredictionWidget from './components/PredictionWidget';
import AdminPanel from './components/AdminPanel';
import NewsFeed from './components/NewsFeed';
import { INITIAL_COMMODITIES, MOCK_NEWS } from './constants';
import { ICommodity, ViewState, IPredictionConfig } from './types';
import { generateBriefing } from './services/geminiService';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // State for Commodities (Lifted up to support Admin changes)
  const [commodities, setCommodities] = useState<ICommodity[]>(INITIAL_COMMODITIES);
  const [selectedCommodityId, setSelectedCommodityId] = useState<string>(INITIAL_COMMODITIES[0].id);

  // Admin Config State
  const [predictionConfig, setPredictionConfig] = useState<IPredictionConfig>({
    sensitivity: 'Medium',
    volatilityThreshold: 2.5,
    movingAveragePeriod: 14
  });

  const [briefing, setBriefing] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const userName = "Zainab";

  const selectedCommodity = commodities.find(c => c.id === selectedCommodityId) || commodities[0];

  useEffect(() => {
    // Generate an initial AI briefing on load
    const loadBriefing = async () => {
        if(!process.env.API_KEY) {
            setBriefing("Welcome, Zainab. Please configure your API Key to receive daily briefings on the Nigerian Grains Market.");
            return;
        }
        // Only brief on top 3 to save tokens
        const names = commodities.slice(0, 3).map(c => c.name).join(', ');
        const text = await generateBriefing(names);
        setBriefing(text);
    };
    loadBriefing();
  }, []); // Run once on mount

  const handleAskAI = (query: string) => {
    setActiveView(ViewState.INTELLIGENCE);
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => { setActiveView(view); setSidebarOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeView === view 
          ? 'bg-green-700 text-white shadow-lg shadow-green-700/20' 
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      
      {/* Sidebar - Mobile Responsive */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h1 className="text-xl font-bold text-green-800">
              Dalhatu Grains
            </h1>
            <p className="text-xs text-slate-500 mt-1">Nigerian Commodity Exchange</p>
          </div>

          <div className="flex-1 p-4 space-y-2">
            <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem view={ViewState.MARKET} icon={BarChart2} label="Grains Market" />
            <NavItem view={ViewState.INTELLIGENCE} icon={Radio} label="Intelligence" />
            <NavItem view={ViewState.PORTFOLIO} icon={Briefcase} label="Portfolio" />
            
            <div className="pt-4 border-t border-slate-100 mt-4">
               <NavItem view={ViewState.ADMIN} icon={ShieldCheck} label="Admin Panel" />
            </div>
          </div>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-800 font-bold">
                {userName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{userName} Dalhatu</p>
                <p className="text-xs text-slate-500 truncate">Senior Broker</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h2 className="text-lg font-semibold text-slate-800">
              {activeView === ViewState.DASHBOARD && 'Overview'}
              {activeView === ViewState.MARKET && 'Market Analysis'}
              {activeView === ViewState.INTELLIGENCE && 'AI Intelligence'}
              {activeView === ViewState.PORTFOLIO && 'Client Portfolio'}
              {activeView === ViewState.ADMIN && 'Admin Configuration'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <input 
                type="text" 
                placeholder="Search crop ticker..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-green-500 w-64"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
            <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-full relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
          
          {/* DAILY BRIEFING BANNER */}
          {activeView === ViewState.DASHBOARD && briefing && (
            <div className="mb-8 bg-gradient-to-r from-green-900 to-green-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-green-300 mb-2">Daily Grains Market Briefing</h3>
                    <div className="prose prose-invert prose-sm max-w-none">
                       <p className="whitespace-pre-line leading-relaxed opacity-90">{briefing}</p>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            </div>
          )}
          
          {/* ADMIN PANEL VIEW */}
          {activeView === ViewState.ADMIN ? (
             <AdminPanel 
                commodities={commodities}
                onAddCommodity={(c) => setCommodities(prev => [...prev, c])}
                onRemoveCommodity={(id) => setCommodities(prev => prev.filter(c => c.id !== id))}
                config={predictionConfig}
                onUpdateConfig={setPredictionConfig}
             />
          ) : (
             /* STANDARD DASHBOARD VIEW */
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full min-h-[500px]">
            
                {/* LEFT COLUMN: Data & Charts */}
                <div className="lg:col-span-2 space-y-8">
                    {activeView !== ViewState.INTELLIGENCE && (
                        <>
                            {/* Summary Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                    { label: 'Portfolio Value', val: '₦45,230,000', trend: '+2.4%', good: true },
                                    { label: 'Open Positions', val: `${commodities.length} Active`, trend: 'Maize & Soy', good: null },
                                    { label: 'Daily P&L', val: '-₦124,000', trend: '-0.25%', good: false },
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                        <p className="text-xs font-medium text-slate-500 uppercase">{stat.label}</p>
                                        <p className="text-xl lg:text-2xl font-bold text-slate-800 mt-1">{stat.val}</p>
                                        <p className={`text-xs font-medium mt-1 ${
                                            stat.good === true ? 'text-emerald-600' : stat.good === false ? 'text-red-600' : 'text-blue-600'
                                        }`}>
                                            {stat.trend}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Chart and Prediction */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <CommodityChart commodity={selectedCommodity} />
                                <PredictionWidget 
                                    commodity={selectedCommodity} 
                                    onAskAI={handleAskAI} 
                                    config={predictionConfig}
                                />
                            </div>

                            {/* Market Table */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                                    <h3 className="font-bold text-slate-800">Commodity Watchlist (NGN/Kg)</h3>
                                    <button className="text-sm text-green-600 font-medium hover:underline">View All</button>
                                </div>
                                <MarketTable 
                                    commodities={commodities} 
                                    onSelect={(c) => setSelectedCommodityId(c.id)} 
                                    selectedId={selectedCommodityId}
                                />
                            </div>
                        </>
                    )}
                    
                    {/* Full screen Copilot if in Intelligence view */}
                    {activeView === ViewState.INTELLIGENCE && (
                        <div className="h-full">
                            <AICopilot userName={userName} />
                        </div>
                    )}
                </div>

                {/* RIGHT COLUMN: News & Chat (if not full screen) */}
                <div className="space-y-8 flex flex-col">
                  {activeView !== ViewState.INTELLIGENCE && (
                      <>
                        <div className="flex-1 min-h-[400px]">
                            <AICopilot userName={userName} />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-slate-800">Local Market News</h3>
                            </div>
                            <NewsFeed news={MOCK_NEWS} />
                        </div>
                      </>
                  )}
                </div>
              </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;