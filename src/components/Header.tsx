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
    <header className="bg-white border-b border-slate-200 px-4 py-3 text-slate-900 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40 shadow-sm">
      {/* Title & Branding */}
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-600 font-mono font-bold text-sm shadow-inner">
          <Sparkles className="w-5 h-5 text-sky-600" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
              singles-hdb-sg
            </span>
            <span className="text-xs text-slate-500 font-mono">UX & PSD AUDIT ENGINE</span>
          </div>
          <h1 className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-2">
            An Audit of 2 SG Housing sites
          </h1>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
        <button
          onClick={() => setCurrentTab('overview')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'overview'
              ? 'bg-sky-600 text-white font-bold shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setCurrentTab('surfaces')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'surfaces'
              ? 'bg-sky-600 text-white font-bold shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Presentation className="w-3.5 h-3.5" />
          <span>Teardown Surfaces</span>
        </button>

        <button
          onClick={() => setCurrentTab('psd28')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'psd28'
              ? 'bg-sky-600 text-white font-bold shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>28 PSD Principles</span>
        </button>

        <button
          onClick={() => setCurrentTab('scorecard')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            currentTab === 'scorecard'
              ? 'bg-sky-600 text-white font-bold shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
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
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search audit points..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
          />
        </div>

        {/* Toggle Hide Click Points */}
        <button
          onClick={() => setShowClickPoints(!showClickPoints)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
            showClickPoints
              ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
              : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
          }`}
          title="Toggle overlay badges on mock screen"
        >
          <span className={`w-2 h-2 rounded-full ${showClickPoints ? 'bg-rose-500 animate-pulse' : 'bg-slate-400'}`} />
          {showClickPoints ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showClickPoints ? 'Hide click points' : 'Show click points'}</span>
        </button>

        {/* Presenter Mode Toggle */}
        <button
          onClick={() => setPresenterMode(!presenterMode)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            presenterMode
              ? 'bg-sky-100 border-sky-300 text-sky-800 font-bold'
              : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
          }`}
          title="Presenter View Mode"
        >
          {presenterMode ? 'Presenter Active' : 'Presenter Mode'}
        </button>
      </div>
    </header>
  );
};
