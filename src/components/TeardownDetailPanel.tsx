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
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between space-y-5 text-slate-800 font-sans relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-50 rounded-full blur-3xl pointer-events-none" />

      {/* Top Breadcrumb & Surface Header */}
      <div>
        <div className="text-[11px] font-mono tracking-widest text-sky-700 uppercase mb-1 flex items-center gap-1.5 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
          <span>{surface.categoryBreadcrumb}</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center justify-between">
          <span>{surface.title}</span>
          <span className="text-xs font-mono text-slate-600 font-normal bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
            {surface.auditPoints.length} Click Points
          </span>
        </h2>

        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
          {surface.description}
        </p>
      </div>

      {/* CLICK POINTS, SELECT TO UNFOLD Quick Pills Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase font-semibold">
            CLICK POINTS, SELECT TO UNFOLD
          </span>
          <span className="text-[10px] font-mono text-sky-700 font-bold">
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
                className={`w-9 h-9 rounded-xl font-bold font-mono text-xs transition-all flex items-center justify-center shadow-sm ${
                  isSelected
                    ? 'bg-sky-600 text-white ring-2 ring-sky-300 scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {pt.badgeNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN UNFOLDED AUDIT CARD */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 relative">
        
        {/* Card Header: Badge + Title + Rating Tag */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-sky-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm ring-2 ring-sky-200">
            {selectedPoint.badgeNumber}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                {selectedPoint.title}
              </h3>
              {selectedPoint.ratingScore && (
                <span className="bg-sky-100 text-sky-800 border border-sky-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                  {selectedPoint.ratingScore}
                </span>
              )}
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="bg-white text-slate-700 text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-slate-200 flex items-center gap-1 shadow-xs">
                <Tag className="w-3 h-3 text-sky-600" />
                {selectedPoint.systemTag || selectedPoint.frameworkCategory}
              </span>
              <span className="bg-sky-100 text-sky-800 text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-sky-200">
                {selectedPoint.categoryTag}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 my-2" />

        {/* ON SCREEN SECTION */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-500 font-bold">
            <Eye className="w-3.5 h-3.5 text-sky-600" />
            <span>ON SCREEN</span>
          </div>
          <p className="text-xs font-mono bg-white p-2.5 rounded-lg border border-slate-200 text-slate-800">
            {selectedPoint.onScreen}
          </p>
        </div>

        {/* WHY IT WORKS / UX AUDIT SECTION */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-500 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>WHY IT WORKS & PERSUASIVE ANALYSIS</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
            {selectedPoint.whyItWorks}
          </p>
        </div>

        {/* ACADEMIC EVIDENCE / PRINCIPLE SECTION */}
        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-slate-500 font-bold">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>EVIDENCE & THEORETICAL FRAMEWORK</span>
          </div>
          <p className="text-xs text-emerald-900 font-mono bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200 leading-relaxed">
            {selectedPoint.evidence}
          </p>
        </div>

      </div>

      {/* Bottom Switcher Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 transition border border-slate-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev Point</span>
        </button>

        <span className="text-[11px] text-slate-400 font-mono">
          Use ← / → keyboard arrows
        </span>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-mono font-bold text-white transition shadow-sm"
        >
          <span>Next Point</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
