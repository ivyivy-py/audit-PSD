import React, { useState } from 'react';
import { AuditPoint } from '../types';
import { ShoppingBag, Check, HeartHandshake } from 'lucide-react';

interface MockScreenFreshMartProps {
  auditPoints: AuditPoint[];
  selectedPointId: number;
  onSelectPoint: (point: AuditPoint) => void;
  showClickPoints: boolean;
}

export const MockScreenFreshMart: React.FC<MockScreenFreshMartProps> = ({
  auditPoints,
  selectedPointId,
  onSelectPoint,
  showClickPoints,
}) => {
  const [roundedUp, setRoundedUp] = useState(false);
  const [autoRoundup, setAutoRoundup] = useState(false);

  return (
    <div className="relative w-full max-w-md mx-auto bg-slate-950 p-4 rounded-2xl border-4 border-slate-800 shadow-2xl overflow-hidden font-sans select-none">
      {/* Device Bezel Top Bar */}
      <div className="flex justify-between items-center px-3 py-1.5 bg-rose-950/40 text-[10px] font-mono text-slate-400 border-b border-rose-900/30 mb-3 rounded-t-lg">
        <span className="text-rose-400 font-bold tracking-wider">FRESHMART · LANE 6</span>
        <span className="bg-rose-900/60 text-rose-200 px-1.5 py-0.5 rounded uppercase text-[9px] font-semibold">
          SELF-CHECKOUT
        </span>
      </div>

      {/* Main Terminal Screen Canvas */}
      <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 text-slate-100 shadow-inner relative min-h-[520px] flex flex-col justify-between">
        
        {/* Top Total Price Area */}
        <div className="bg-rose-950/30 border border-rose-900/40 rounded-xl p-4 mb-4 relative">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs uppercase font-mono tracking-wider text-rose-300 block mb-1">Total</span>
              <span className="text-xs text-slate-400">14 items · member price applied</span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
                S${roundedUp ? '49.00' : '48.20'}
              </span>
            </div>
          </div>
        </div>

        {/* Round Up Prompt Card */}
        <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/80 mb-3 space-y-3 relative">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Round up for the Food Bank?</h4>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                Your neighbours in this store gave <span className="text-emerald-400 font-bold">S$4,120</span> last month.
              </p>
            </div>
          </div>

          {/* Action Choice Buttons */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => setRoundedUp(true)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md ${
                roundedUp
                  ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-300'
                  : 'bg-emerald-700 hover:bg-emerald-600 text-white'
              }`}
            >
              {roundedUp && <Check className="w-3.5 h-3.5" />}
              <span>Yes, round up</span>
            </button>
            <button
              onClick={() => setRoundedUp(false)}
              className="text-xs text-slate-400 hover:text-slate-200 px-3 py-2 transition"
            >
              No thanks
            </button>
          </div>
        </div>

        {/* Guilt Prompt Friction Card */}
        <div className="bg-amber-950/20 border border-amber-800/40 rounded-lg p-2.5 mb-3 text-center">
          <p className="text-[11px] italic text-amber-200/90 leading-tight">
            "I'd rather keep my 80 cents" — most shoppers round up. Are you sure?
          </p>
        </div>

        {/* Store Monthly Goal Progress */}
        <div className="bg-slate-950/60 rounded-lg p-2.5 border border-slate-800 mb-3">
          <div className="flex justify-between items-center text-[11px] mb-1.5 font-mono">
            <span className="text-slate-400">Store goal this month</span>
            <span className="text-emerald-400 font-bold">
              S${roundedUp ? '4,120.80' : '4,120'} / S$5,000
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: '82.4%' }} />
          </div>
        </div>

        {/* Auto Round Up Checkbox */}
        <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer mb-4 bg-slate-800/40 p-2 rounded-lg border border-slate-800 hover:bg-slate-800/80 transition">
          <input
            type="checkbox"
            checked={autoRoundup}
            onChange={(e) => setAutoRoundup(e.target.checked)}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-900 border-slate-700"
          />
          <span>Make my round-up automatic on every visit</span>
        </label>

        {/* Pay CTA Button */}
        <button className="w-full bg-slate-100 hover:bg-white text-slate-950 py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide transition shadow-lg flex items-center justify-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          <span>Pay S${roundedUp ? '49.00' : '48.20'}</span>
        </button>

      </div>

      {/* OVERLAY CLICK POINTS (NUMBERED CIRCLE BADGES) */}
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
                  ? 'bg-rose-600 text-white ring-4 ring-rose-400/80 scale-125 animate-bounce'
                  : 'bg-rose-600 hover:bg-rose-500 text-white ring-2 ring-white/80 hover:scale-110'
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
