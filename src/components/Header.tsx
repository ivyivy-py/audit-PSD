import React from 'react';
import { Eye, EyeOff, Presentation, Search, Sparkles, Layers, CheckSquare, BarChart3 } from 'lucide-react';

interface HeaderProps {
  currentTab: 'surfaces' | 'psd28' | 'scorecard' | 'overview';
  setCurrentTab: (tab: 'surfaces' | 'psd28' | 'scorecard' | 'overview') => void;
  showClickPoints: boolean;
  setShowClickPoints: (show: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  presenterMode: boolean;
  setPresenterMode: (mode: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  showClickPoints,
  setShowClickPoints,
  searchQuery,
  setSearchQuery,
  presenterMode,
  setPresenterMode,
}) => {
  return (
    <header className="bg-[#0b0f19] border-b border-slate-800/80 px-4 py-3 text-slate-100 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40 shadow-2xl">
      {/* Title & Branding */}
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 font-mono font-bold text-sm shadow-inner">
          <Sparkles className="w-5 h-5 text-sky-400" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2 py-0.5 rounded">
              singles-hdb-sg
            </span>
            <span className="text-xs text-slate-400 font-mono">UX & PSD AUDIT ENGINE</span>
          </div>
          <h1 className="text-base font-semibold tracking-tight text-white flex items-center gap-2">
            Persuasive UX & PSD Teardown
          </h1>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center bg-[#131b2e] p-1 rounded-xl border border-slate-800/80">
        <button
          onClick={() => setCurrentTab('overview')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'overview'
              ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-950'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setCurrentTab('surfaces')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'surfaces'
              ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-950'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Presentation className="w-3.5 h-3.5" />
          <span>Teardown Surfaces</span>
        </button>

        <button
          onClick={() => setCurrentTab('psd28')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'psd28'
              ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-950'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>28 PSD Principles</span>
        </button>

        <button
          onClick={() => setCurrentTab('scorecard')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'scorecard'
              ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-950'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Compare & Roadmap</span>
        </button>
      </nav>

      {/* Controls: Search, Click Points Toggle, Presenter Mode */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:block w-44">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search audit points..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#131b2e] border border-slate-800 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
          />
        </div>

        {/* Toggle Hide Click Points */}
        <button
          onClick={() => setShowClickPoints(!showClickPoints)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
            showClickPoints
              ? 'bg-rose-950/50 border-rose-700/60 text-rose-300 hover:bg-rose-900/60'
              : 'bg-[#131b2e] border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
          title="Toggle overlay badges on mock screen"
        >
          <span className={`w-2 h-2 rounded-full ${showClickPoints ? 'bg-rose-500 animate-pulse' : 'bg-slate-500'}`} />
          {showClickPoints ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showClickPoints ? 'Hide click points' : 'Show click points'}</span>
        </button>

        {/* Presenter Mode Toggle */}
        <button
          onClick={() => setPresenterMode(!presenterMode)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            presenterMode
              ? 'bg-sky-500/20 border-sky-400/60 text-sky-300 font-bold'
              : 'bg-[#131b2e] border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
          title="Presenter View Mode"
        >
          {presenterMode ? 'Presenter Active' : 'Presenter Mode'}
        </button>
      </div>
    </header>
  );
};
