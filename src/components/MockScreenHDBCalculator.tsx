import React, { useState } from 'react';
import { AuditPoint } from '../types';
import { Calculator, CheckCircle2, Info, Building2, Wallet } from 'lucide-react';

interface MockScreenHDBCalculatorProps {
  auditPoints: AuditPoint[];
  selectedPointId: number;
  onSelectPoint: (point: AuditPoint) => void;
  showClickPoints: boolean;
}

export const MockScreenHDBCalculator: React.FC<MockScreenHDBCalculatorProps> = ({
  auditPoints,
  selectedPointId,
  onSelectPoint,
  showClickPoints,
}) => {
  const [selectedTown, setSelectedTown] = useState('Bedok');
  const [flatType, setFlatType] = useState<'2-Room' | '3-Room' | '4-Room'>('2-Room');
  const [monthlyIncome, setMonthlyIncome] = useState(4200);
  const [cpfSavings, setCpfSavings] = useState(65000);
  const [enableGrant, setEnableGrant] = useState(true);

  // Calculations
  const calculatedGrant = enableGrant ? (monthlyIncome <= 4500 ? 40000 : 25000) : 0;
  const estimatedFlatPrice = flatType === '2-Room' ? 145000 : flatType === '3-Room' ? 380000 : 540000;
  const netLoanNeeded = Math.max(0, estimatedFlatPrice - cpfSavings - calculatedGrant);
  const monthlyInstallment = Math.round((netLoanNeeded * 0.0042) + 420);
  const comfortableCashflow = monthlyIncome - monthlyInstallment - 1200;

  return (
    <div className="relative w-full max-w-lg mx-auto bg-slate-950 p-4 rounded-2xl border-4 border-slate-800 shadow-2xl font-sans select-none">
      {/* Device Top Bar */}
      <div className="flex justify-between items-center px-3 py-1.5 bg-slate-900 text-[10px] font-mono text-slate-400 border-b border-slate-800 mb-3 rounded-t-lg">
        <span className="text-emerald-400 font-bold flex items-center gap-1">
          <Calculator className="w-3.5 h-3.5" /> SINGLES HDB CALCULATOR
        </span>
        <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[9px] font-bold">
          LIVE DEMO
        </span>
      </div>

      {/* Main Interactive Screen */}
      <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-slate-100 shadow-inner space-y-4 relative min-h-[520px]">
        
        {/* Step Indicator */}
        <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px] flex items-center justify-center">1</span>
            <span className="font-semibold text-white">Step 1: Towns & Flat Types</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-mono">100% Tailored for Singles</span>
        </div>

        {/* Town Selection */}
        <div>
          <label className="text-[11px] font-mono text-slate-400 block mb-1.5 uppercase tracking-wider">
            Select Planning Area / Town
          </label>
          <div className="flex flex-wrap gap-1.5">
            {['Bedok', 'Bishan', 'Clementi', 'Tampines', 'Woodlands'].map((town) => (
              <button
                key={town}
                onClick={() => setSelectedTown(town)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                  selectedTown === town
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {town}
              </button>
            ))}
          </div>
        </div>

        {/* Flat Size Pill Buttons */}
        <div>
          <label className="text-[11px] font-mono text-slate-400 block mb-1.5 uppercase tracking-wider">
            Flat Size Options (Singles Scheme)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { type: '2-Room', label: '2-Room Flexi', BTO: true },
              { type: '3-Room', label: '3-Room Resale', BTO: false },
              { type: '4-Room', label: '4-Room Resale', BTO: false },
            ].map((item) => (
              <button
                key={item.type}
                onClick={() => setFlatType(item.type as '2-Room' | '3-Room' | '4-Room')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold border flex flex-col items-center justify-center transition ${
                  flatType === item.type
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[9px] font-mono text-slate-400 mt-0.5">
                  {item.BTO ? 'BTO Eligible' : 'Resale Only'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Sliders: Income & CPF */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1 font-mono">
              <span className="text-slate-400">Monthly Fixed Income</span>
              <span className="text-emerald-400 font-bold">S${monthlyIncome.toLocaleString()}/mo</span>
            </div>
            <input
              type="range"
              min="2000"
              max="9000"
              step="100"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1 font-mono">
              <span className="text-slate-400">CPF OA & Cash Savings</span>
              <span className="text-emerald-400 font-bold">S${cpfSavings.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="150000"
              step="5000"
              value={cpfSavings}
              onChange={(e) => setCpfSavings(Number(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Grant Toggle */}
        <div className="flex items-center justify-between bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 text-xs">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <span className="font-semibold text-white block">EHG Single Housing Grant</span>
              <span className="text-[10px] text-slate-400">Auto-calculated based on S${monthlyIncome} income</span>
            </div>
          </div>
          <span className="text-emerald-400 font-bold font-mono">
            +S${calculatedGrant.toLocaleString()}
          </span>
        </div>

        {/* Results Feasibility Card */}
        <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-3.5 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Estimated Est. Price ({selectedTown})</span>
            <span className="text-white font-bold font-mono">S${estimatedFlatPrice.toLocaleString()}</span>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-medium">Est. Monthly HDB Loan Payment (2.6%)</span>
            <span className="text-emerald-300 font-bold font-mono">~S${monthlyInstallment}/mo</span>
          </div>

          <div className="pt-2 border-t border-emerald-800/50 flex justify-between items-center text-xs font-mono">
            <span className="text-emerald-200">Net Comfortable Cashflow Buffer</span>
            <span className={`font-bold px-2 py-0.5 rounded ${comfortableCashflow >= 0 ? 'bg-emerald-900 text-emerald-200' : 'bg-rose-950 text-rose-300'}`}>
              S${comfortableCashflow.toLocaleString()}/mo
            </span>
          </div>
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
                  ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-300 scale-125 animate-bounce'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white ring-2 ring-white/80 hover:scale-110'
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
