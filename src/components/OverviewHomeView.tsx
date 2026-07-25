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
    <div className="space-y-8 font-sans text-slate-100 max-w-6xl mx-auto">
      
      {/* HERO HERO TITLE CARD (Matching Slide 1 from PDF) */}
      <div className="bg-gradient-to-br from-[#0f172a] via-[#0b0f19] to-[#131b2e] border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-700/60 text-sky-300 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>PERSUASIVE TECH & HUMAN-CENTERED UX AUDIT</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            MySGHousing vs Singles HDB Strategy Calculator
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
            A comparative UX analysis of <span className="text-sky-300 font-mono">mysghousing.com</span> versus <span className="text-emerald-300 font-mono">singles-hdb-sg.vercel.app</span> anchored in BJ Fogg's Behavior Model (B=MAP), Don Norman's Interaction Design Principles, and Oinas-Kukkonen & Harjumaa's 28 Persuasive System Design (PSD) framework.
          </p>
        </div>

        {/* Start Lecture Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 relative z-10">
          <button
            onClick={onStartLecture}
            className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm transition shadow-lg shadow-sky-950/50 flex items-center gap-2 group"
          >
            <Presentation className="w-4 h-4" />
            <span>Start Interactive Teardown Lecture</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>

          <button
            onClick={onOpenPSD28}
            className="px-6 py-3.5 rounded-xl bg-[#131b2e] hover:bg-[#1c2742] text-slate-200 font-bold text-sm border border-slate-700 transition flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Explore All 28 PSD Audit Principles</span>
          </button>
        </div>

      </div>

      {/* EVALUATION FRAMEWORK SYNTHESIS (Matching Slide 2 from PDF) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Theory & Frameworks */}
        <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-4">
          <div>
            <span className="text-xs font-mono uppercase text-sky-400 font-bold tracking-wider">
              EVALUATION FRAMEWORK SYNTHESIS
            </span>
            <h3 className="text-xl font-bold text-white mt-1">Bridging Behavior & Cognition</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              This audit evaluates how effectively digital platforms convert user intention into informed financial housing decisions:
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="bg-[#0b0f19] p-4 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span>BJ Fogg Behavior Model (B=MAP)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-4">
                Evaluates Behavior driven by Motivation, Ability (Simplicity), and Triggers.
              </p>
            </div>

            <div className="bg-[#0b0f19] p-4 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Don Norman Interaction Design Principles</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-4">
                Evaluates Usability through Affordances, Signifiers, Constraints, Mapping, Feedback, and Mental Models.
              </p>
            </div>

            <div className="bg-[#0b0f19] p-4 rounded-xl border border-slate-800/80 space-y-1">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span>Oinas-Kukkonen & Harjumaa 28 PSD Principles</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-4">
                Primary Task Support, Dialogue Support, System Credibility, and Social Support.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Key Surfaces Included */}
        <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono uppercase text-sky-400 font-bold tracking-wider">
              INTERACTIVE SURFACES INCLUDED
            </span>
            <h3 className="text-xl font-bold text-white mt-1">3 Teardown Surfaces Ready to Present</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Clickable circle badges anchored directly onto real interactive UI mockups:
            </p>
          </div>

          <div className="space-y-3">
            <div className="bg-[#0b0f19] p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-950 text-rose-400 flex items-center justify-center font-bold text-xs border border-rose-800">
                  #1
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">FreshMart Self-Checkout</h5>
                  <p className="text-[10px] text-slate-400 font-mono">Retail Nudge & System 1 Kahneman</p>
                </div>
              </div>
              <span className="text-xs font-mono text-rose-400 font-bold">6 Points</span>
            </div>

            <div className="bg-[#0b0f19] p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-950 text-sky-400 flex items-center justify-center font-bold text-xs border border-sky-800">
                  #2
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Singles HDB Calculator</h5>
                  <p className="text-[10px] text-slate-400 font-mono">Tailored Persuasive Architecture</p>
                </div>
              </div>
              <span className="text-xs font-mono text-sky-400 font-bold">7 Points</span>
            </div>

            <div className="bg-[#0b0f19] p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-950 text-amber-400 flex items-center justify-center font-bold text-xs border border-amber-800">
                  #3
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">MySGHousing Commercial Portal</h5>
                  <p className="text-[10px] text-slate-400 font-mono">High Friction & Ad Overhead</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-400 font-bold">5 Points</span>
            </div>
          </div>

          <button
            onClick={onStartLecture}
            className="w-full bg-[#1c2742] hover:bg-[#253457] text-slate-200 py-3 rounded-xl font-bold text-xs border border-slate-700 transition flex items-center justify-center gap-2"
          >
            <span>Open Surface #1 (FreshMart)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
