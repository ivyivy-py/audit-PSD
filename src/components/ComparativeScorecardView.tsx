import React from 'react';
import { persuasiveTechScorecard, psdAuditSummaryScorecard, normanEmotionalUX, strategicRecommendations } from '../data/comparativeData';
import { BarChart2, ShieldCheck, Eye, Cpu, Award, GitCompare, Share2, Info, ArrowRight } from 'lucide-react';

export const ComparativeScorecardView: React.FC = () => {
  return (
    <div className="space-y-8 font-sans text-slate-800">
      
      {/* PERSUASIVE TECH SCORECARD TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-700 font-bold bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-md">
            PERSUASIVE TECH & UX SCORECARD
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-2">
            MySGHousing.com vs Singles HDB Strategy Calculator
          </h2>
          <p className="text-xs text-slate-600">
            Side-by-side comparative analysis evaluated across Fogg Behavior Model dimensions and Norman Interaction Design principles.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-mono uppercase text-[10px]">
                <th className="py-3 px-4 font-semibold">Framework Dimension</th>
                <th className="py-3 px-4 font-semibold">UX Metric Evaluated</th>
                <th className="py-3 px-4 font-semibold text-rose-700">MySGHousing</th>
                <th className="py-3 px-4 font-semibold text-emerald-700">Singles HDB Calculator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {persuasiveTechScorecard.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 font-mono">{row.dimension}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.metricEvaluated}</td>
                  <td className="py-3.5 px-4 font-mono text-rose-700">
                    <span className="bg-rose-50 border border-rose-200 px-2 py-0.5 rounded font-bold">
                      {row.mySgHousingRating} ({row.mySgHousingScore})
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-emerald-700">
                    <span className="bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                      {row.singlesCalcRating} ({row.singlesCalcScore})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PSD AUDIT SUMMARY SCORECARD */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
            28 PSD PRINCIPLES AUDIT SUMMARY
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-2">
            PSD Category Scorecard & Primary Opportunities
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-mono uppercase text-[10px]">
                <th className="py-3 px-4 font-semibold">PSD Category</th>
                <th className="py-3 px-4 font-semibold text-sky-700">Avg Score</th>
                <th className="py-3 px-4 font-semibold">Key Strengths</th>
                <th className="py-3 px-4 font-semibold text-amber-800">Primary Opportunities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {psdAuditSummaryScorecard.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{row.psdCategory}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-sky-700">{row.avgScore}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.keyStrengths}</td>
                  <td className="py-3.5 px-4 text-amber-900 font-mono bg-amber-50/60">{row.primaryOpportunities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NORMAN EMOTIONAL UX DIMENSIONS */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-sky-600" /> Don Norman Emotional UX Dimensions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {normanEmotionalUX.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-sky-100 border border-sky-300 flex items-center justify-center text-sky-700 font-bold">
                {idx === 0 ? <Eye className="w-5 h-5" /> : idx === 1 ? <Cpu className="w-5 h-5" /> : <Award className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{item.level}</h4>
                <p className="text-xs font-mono text-sky-700">{item.subtitle}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* STRATEGIC RECOMMENDATIONS ROADMAP */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md font-bold">
            NEXT STEPS & ROADMAP
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-2">
            Strategic UX Recommendations
          </h2>
          <p className="text-xs text-slate-600">
            By integrating Social Proof (e.g. median single buyer benchmarks) and Dialogue Praise (e.g. financial readiness badges), the app can boost user confidence from analysis into confident real-life action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {strategicRecommendations.map((rec) => (
            <div key={rec.id} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3 relative">
              <div className="w-9 h-9 rounded-xl bg-sky-100 border border-sky-300 flex items-center justify-center text-sky-700 font-bold">
                {rec.id === 1 ? <GitCompare className="w-5 h-5" /> : rec.id === 2 ? <Share2 className="w-5 h-5" /> : <Info className="w-5 h-5" />}
              </div>
              <h4 className="text-sm font-bold text-slate-900">{rec.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                {rec.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
