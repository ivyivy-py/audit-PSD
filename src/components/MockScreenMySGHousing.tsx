import React from 'react';
import { AuditPoint } from '../types';
import { Search, AlertCircle, ExternalLink, PhoneCall } from 'lucide-react';

interface MockScreenMySGHousingProps {
  auditPoints: AuditPoint[];
  selectedPointId: number;
  onSelectPoint: (point: AuditPoint) => void;
  showClickPoints: boolean;
}

export const MockScreenMySGHousing: React.FC<MockScreenMySGHousingProps> = ({
  auditPoints,
  selectedPointId,
  onSelectPoint,
  showClickPoints,
}) => {
  return (
    <div className="relative w-full max-w-lg mx-auto bg-slate-950 p-4 rounded-2xl border-4 border-slate-800 shadow-2xl font-sans select-none">
      {/* Device Header */}
      <div className="flex justify-between items-center px-3 py-1.5 bg-slate-900 text-[10px] font-mono text-slate-400 border-b border-slate-800 mb-3 rounded-t-lg">
        <span className="text-amber-400 font-bold flex items-center gap-1">
          <ExternalLink className="w-3.5 h-3.5" /> MYSGHOUSING.COM
        </span>
        <span className="bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded text-[9px] font-bold">
          COMMERCIAL PORTAL
        </span>
      </div>

      {/* Main Screen Canvas */}
      <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-slate-100 shadow-inner space-y-3 relative min-h-[520px]">
        
        {/* Ad Banner Popup */}
        <div className="bg-gradient-to-r from-amber-950/80 to-rose-950/80 border border-amber-500/40 rounded-xl p-3 flex justify-between items-center shadow">
          <div className="space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider font-mono bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded font-bold">
              SPONSORED
            </span>
            <h4 className="text-xs font-bold text-amber-200">Bank Refinancing Home Loans @ 3.85%</h4>
            <p className="text-[10px] text-slate-300">Speak to our featured mortgage broker now!</p>
          </div>
          <button className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1.5 rounded-lg shrink-0">
            Apply Now
          </button>
        </div>

        {/* Portal Filter Section */}
        <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-2">
          <div className="flex gap-2">
            <div className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span>Search Bedok, Bishan, Clementi...</span>
            </div>
            <button className="bg-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700 font-medium">
              Filter
            </button>
          </div>

          <div className="flex gap-2 text-[10px] font-mono text-slate-400">
            <span className="bg-slate-800 px-2 py-1 rounded">4-Room Family</span>
            <span className="bg-slate-800 px-2 py-1 rounded">5-Room Executive</span>
            <span className="text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Single Grants Missing
            </span>
          </div>
        </div>

        {/* Static Listing Cards */}
        <div className="space-y-2">
          {[
            { title: 'Bedok North Ave 3 · 4-Room Model A', price: 'S$580,000', agent: 'PropAgent Alex', sqft: '1,012 sqft' },
            { title: 'Bishan St 22 · 5-Room Improved', price: 'S$890,000', agent: 'Realty Star SG', sqft: '1,291 sqft' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 flex justify-between items-center">
              <div>
                <h5 className="text-xs font-bold text-white">{item.title}</h5>
                <p className="text-[10px] text-slate-400 mt-0.5">{item.sqft} · Listed by {item.agent}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-extrabold text-amber-400 font-mono block">{item.price}</span>
                <span className="text-[9px] text-slate-500">Manual calculation required</span>
              </div>
            </div>
          ))}
        </div>

        {/* Agent Inquiry Lead Form */}
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2">
          <h5 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" /> Request Viewing & Valuation Call
          </h5>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Your Name"
              readOnly
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-400"
            />
            <input
              type="text"
              placeholder="Phone Number"
              readOnly
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-400"
            />
          </div>
          <button className="w-full bg-slate-800 text-slate-300 py-1.5 rounded text-xs font-bold border border-slate-700">
            Submit Inquiry (Full Page Reload)
          </button>
        </div>

      </div>

      {/* OVERLAY CLICK POINTS */}
      {showClickPoints &&
        auditPoints.map((point) => {
          const isSelected = point.id === selectedPointId;
          return (
            <button
              key={point.id}
              onClick={() => onSelectPoint(point)}
              style={{
                top: `${point.yPercent}%`,
                left: `${point.xPercent}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center transition-all duration-300 z-30 shadow-xl ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-300 scale-125 animate-bounce'
                  : 'bg-amber-600 hover:bg-amber-500 text-white ring-2 ring-white/80 hover:scale-110'
              }`}
              title={`Click Point #${point.badgeNumber}: ${point.title}`}
            >
              {point.badgeNumber}
            </button>
          );
        })}
    </div>
  );
};
