import React from 'react';
import { AuditPoint, TeardownSurface } from '../types';
import { Eye, Sparkles, BookOpen, Tag, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface TeardownDetailPanelProps {
  surface: TeardownSurface;
  selectedPoint: AuditPoint;
  onSelectPoint: (point: AuditPoint) => void;
}

export const TeardownDetailPanel: React.FC<TeardownDetailPanelProps> = ({
  surface,
  selectedPoint,
  onSelectPoint,
}) => {
  const currentIndex = surface.auditPoints.findIndex((p) => p.id === selectedPoint.id);

  const handlePrev = () => {
    if (currentIndex > 0) {
      onSelectPoint(surface.auditPoints[currentIndex - 1]);
    } else {
      onSelectPoint(surface.auditPoints[surface.auditPoints.length - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < surface.auditPoints.length - 1) {
      onSelectPoint(surface.auditPoints[currentIndex + 1]);
    } else {
      onSelectPoint(surface.auditPoints[0]);
    }
  };

  return (
    <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col justify-between space-y-5 text-slate-100 font-sans relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Breadcrumb & Surface Header */}
      <div>
        <div className="text-[11px] font-mono tracking-widest text-sky-400 uppercase mb-1 flex items-center gap-1.5 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
          <span>{surface.categoryBreadcrumb}</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white flex items-center justify-between">
          <span>{surface.title}</span>
          <span className="text-xs font-mono text-slate-300 font-normal bg-[#0b0f19] px-2.5 py-1 rounded-md border border-slate-800">
            {surface.auditPoints.length} Click Points
          </span>
        </h2>

        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed bg-[#0b0f19] p-3 rounded-xl border border-slate-800/80">
          {surface.description}
        </p>
      </div>

      {/* CLICK POINTS, SELECT TO UNFOLD Quick Pills Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-semibold">
            CLICK POINTS, SELECT TO UNFOLD
          </span>
          <span className="text-[10px] font-mono text-sky-400 font-bold">
            Point {selectedPoint.badgeNumber} of {surface.auditPoints.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {surface.auditPoints.map((pt) => {
            const isSelected = pt.id === selectedPoint.id;
            return (
              <button
                key={pt.id}
                onClick={() => onSelectPoint(pt)}
                className={`w-9 h-9 rounded-xl font-bold font-mono text-xs transition-all flex items-center justify-center shadow ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 ring-2 ring-sky-300 shadow-sky-950 scale-105'
                    : 'bg-[#0b0f19] text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700'
                }`}
              >
                {pt.badgeNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN UNFOLDED AUDIT CARD */}
      <div className="bg-[#0b0f19] border border-slate-800 rounded-xl p-5 shadow-xl space-y-4 relative">
        
        {/* Card Header: Badge + Title + Rating Tag */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-sky-500 text-slate-950 font-black text-sm flex items-center justify-center shrink-0 shadow-lg ring-2 ring-sky-300/40">
            {selectedPoint.badgeNumber}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-white tracking-tight">
                {selectedPoint.title}
              </h3>
              {selectedPoint.ratingScore && (
                <span className="bg-sky-950 text-sky-300 border border-sky-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                  {selectedPoint.ratingScore}
                </span>
              )}
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="bg-[#131b2e] text-slate-200 text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-slate-700 flex items-center gap-1">
                <Tag className="w-3 h-3 text-sky-400" />
                {selectedPoint.systemTag || selectedPoint.frameworkCategory}
              </span>
              <span className="bg-sky-950/60 text-sky-300 text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-sky-900/60">
                {selectedPoint.categoryTag}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 my-2" />

        {/* ON SCREEN SECTION */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-400 font-bold">
            <Eye className="w-3.5 h-3.5 text-sky-400" />
            <span>ON SCREEN</span>
          </div>
          <p className="text-xs font-mono bg-[#131b2e] p-2.5 rounded-lg border border-slate-800 text-sky-200">
            {selectedPoint.onScreen}
          </p>
        </div>

        {/* WHY IT WORKS / UX AUDIT SECTION */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-400 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>WHY IT WORKS & PERSUASIVE ANALYSIS</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed bg-[#131b2e]/60 p-3 rounded-lg border border-slate-800">
            {selectedPoint.whyItWorks}
          </p>
        </div>

        {/* ACADEMIC EVIDENCE / PRINCIPLE SECTION */}
        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-400 font-bold">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>EVIDENCE & THEORETICAL FRAMEWORK</span>
          </div>
          <p className="text-xs text-emerald-300/90 font-mono bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-900/40 leading-relaxed">
            {selectedPoint.evidence}
          </p>
        </div>

      </div>

      {/* Bottom Switcher Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0b0f19] hover:bg-slate-800 text-xs font-mono font-medium text-slate-300 transition border border-slate-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev Point</span>
        </button>

        <span className="text-[11px] text-slate-500 font-mono">
          Use ← / → keyboard arrows
        </span>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-xs font-mono font-bold text-slate-950 transition shadow-md shadow-sky-950"
        >
          <span>Next Point</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
