import React from 'react';
import { Sparkles, Layers, ArrowRight, ShieldCheck, CheckCircle, Calculator, HeartHandshake, Presentation } from 'lucide-react';

interface OverviewHomeViewProps {
  onStartLecture: () => void;
  onOpenPSD28: () => void;
}

export const OverviewHomeView: React.FC<OverviewHomeViewProps> = ({
  onStartLecture,
  onOpenPSD28,
}) => {
  return (
    <div className="space-y-8 font-sans text-slate-800 max-w-6xl mx-auto">
      
      {/* HERO HERO TITLE CARD */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6 relative overflow-hidden">
        
        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>PERSUASIVE TECH & HUMAN-CENTERED UX AUDIT</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            An Audit of 2 SG Housing sites
          </h1>

          <p className="text-sm md:text-base text-slate-600 max-w-3xl leading-relaxed">
            A comparative UX analysis of <span className="text-sky-700 font-mono font-semibold">mysghousing.com</span> versus <span className="text-emerald-700 font-mono font-semibold">singles-hdb-sg.vercel.app</span> anchored in BJ Fogg's Behavior Model (B=MAP), Don Norman's Interaction Design Principles, and Oinas-Kukkonen & Harjumaa's 28 Persuasive System Design (PSD) framework.
          </p>
        </div>

        {/* Start Lecture Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 relative z-10">
          <button
            onClick={onStartLecture}
            className="px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-sm transition shadow-md flex items-center gap-2 group"
          >
            <Presentation className="w-4 h-4" />
            <span>Start Interactive Teardown Lecture</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>

          <button
            onClick={onOpenPSD28}
            className="px-6 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-200 transition flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Explore All 28 PSD Audit Principles</span>
          </button>
        </div>

      </div>

      {/* EVALUATION FRAMEWORK SYNTHESIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Theory & Frameworks */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-sky-700 font-bold tracking-wider">
              EVALUATION FRAMEWORK SYNTHESIS
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">Bridging Behavior & Cognition</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              This audit evaluates how effectively digital platforms convert user intention into informed financial housing decisions:
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-sky-700 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                <span>BJ Fogg Behavior Model (B=MAP)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-4">
                Evaluates Behavior driven by Motivation, Ability (Simplicity), and Triggers.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Don Norman Interaction Design Principles</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-4">
                Evaluates Usability through Affordances, Signifiers, Constraints, Mapping, Feedback, and Mental Models.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>Oinas-Kukkonen & Harjumaa 28 PSD Principles</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-4">
                Primary Task Support, Dialogue Support, System Credibility, and Social Support.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Key Surfaces Included */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 flex flex-col justify-between shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-sky-700 font-bold tracking-wider">
              INTERACTIVE SURFACES INCLUDED
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">2 Teardown Surfaces Ready to Present</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Clickable circle badges anchored directly onto real interactive UI mockups:
            </p>
          </div>

          <div className="space-y-3">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs border border-sky-300">
                  #1
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900">Singles HDB Calculator</h5>
                  <p className="text-[10px] text-slate-500 font-mono">Tailored Persuasive Architecture</p>
                </div>
              </div>
              <span className="text-xs font-mono text-sky-700 font-bold">7 Points</span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs border border-amber-300">
                  #2
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900">MySGHousing Commercial Portal</h5>
                  <p className="text-[10px] text-slate-500 font-mono">High Friction & Ad Overhead</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-700 font-bold">5 Points</span>
            </div>
          </div>

          <button
            onClick={onStartLecture}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-bold text-xs border border-slate-200 transition flex items-center justify-center gap-2"
          >
            <span>Open Surface #1 (Singles HDB Calculator)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
