import React, { useState } from 'react';
import { psd28PrinciplesData } from '../data/psd28Principles';
import { PSDPrinciple } from '../types';
import { Search, Filter, CheckCircle2, AlertTriangle, XCircle, ArrowUpRight, BookOpen, Target, Sparkles } from 'lucide-react';

export const PSD28MatrixView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRating, setSelectedRating] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [activeModalPrinciple, setActiveModalPrinciple] = useState<PSDPrinciple | null>(null);

  const categories = [
    'All',
    'Primary Task Support Principles',
    'Dialogue Support Principles',
    'System Credibility Support Principles',
    'Social Support Principles',
  ];

  const filteredPrinciples = psd28PrinciplesData.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesRating = selectedRating === 'All' || item.rating === selectedRating;
    const matchesSearch =
      item.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.evidenceOnScreen.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesRating && matchesSearch;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="bg-[#131b2e] border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <span className="text-xs font-mono tracking-widest text-sky-400 font-bold uppercase bg-sky-950/80 border border-sky-800 px-2.5 py-1 rounded-md">
            OINAS-KUKKONEN & HARJUMAA (2009) FRAMEWORK
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            28 Persuasive System Design (PSD) Principles Audit
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Comprehensive evaluation of the Singles HDB Housing Calculator across the 4 core dimensions of Persuasive Technology: Primary Task Support, Dialogue Support, System Credibility, and Social Support.
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-[#131b2e] border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-950'
                  : 'bg-[#0b0f19] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'All' ? 'All 28 Principles' : cat.replace(' Principles', '')}
            </button>
          ))}
        </div>

        {/* Rating & Search */}
        <div className="flex items-center gap-2">
          {/* Rating filter */}
          <select
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            className="bg-[#0b0f19] border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-400"
          >
            <option value="All">All Ratings</option>
            <option value="HIGH">High Rating</option>
            <option value="MED">Med Rating</option>
            <option value="LOW">Low Rating</option>
          </select>

          {/* Search input */}
          <div className="relative w-48">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter principles..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full bg-[#0b0f19] border border-slate-700 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>

      </div>

      {/* 28 Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredPrinciples.map((item) => (
          <div
            key={item.number}
            onClick={() => setActiveModalPrinciple(item)}
            className="bg-[#131b2e] border border-slate-800 hover:border-sky-400/60 rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-xl flex flex-col justify-between space-y-3 group"
          >
            <div>
              {/* Header: Number Badge & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-lg bg-[#0b0f19] text-sky-400 font-mono font-bold text-xs flex items-center justify-center border border-slate-700 group-hover:bg-sky-500 group-hover:text-slate-950 transition">
                  #{item.number}
                </span>

                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase border ${
                    item.rating === 'HIGH'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      : item.rating === 'MED'
                      ? 'bg-amber-950 text-amber-300 border-amber-800'
                      : 'bg-rose-950 text-rose-300 border-rose-800'
                  }`}
                >
                  {item.rating} ({item.score})
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition">
                {item.name}
              </h3>
              <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                {item.category.replace(' Principles', '')}
              </p>

              {/* Description */}
              <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Evidence Footer */}
            <div className="bg-[#0b0f19] p-2.5 rounded-xl border border-slate-800 text-[11px]">
              <span className="text-[9px] font-mono uppercase text-slate-500 block mb-0.5">ON SCREEN EVIDENCE</span>
              <span className="text-slate-300 font-mono line-clamp-1">{item.evidenceOnScreen}</span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DETAILED VIEW FOR SELECTED PRINCIPLE */}
      {activeModalPrinciple && (
        <div className="fixed inset-0 bg-[#0b0f19]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#131b2e] border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative font-sans text-slate-100">
            
            <button
              onClick={() => setActiveModalPrinciple(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-[#0b0f19] p-1.5 rounded-lg text-xs"
            >
              ✕ Close
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500 text-slate-950 font-mono font-extrabold text-sm flex items-center justify-center shrink-0 shadow-lg">
                #{activeModalPrinciple.number}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">{activeModalPrinciple.name}</h3>
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded border ${
                      activeModalPrinciple.rating === 'HIGH'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        : activeModalPrinciple.rating === 'MED'
                        ? 'bg-amber-950 text-amber-300 border-amber-800'
                        : 'bg-rose-950 text-rose-300 border-rose-800'
                    }`}
                  >
                    {activeModalPrinciple.rating} ({activeModalPrinciple.score})
                  </span>
                </div>
                <p className="text-xs font-mono text-sky-400 mt-1">{activeModalPrinciple.category}</p>
              </div>
            </div>

            <div className="border-t border-slate-800" />

            {/* Description */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-400 font-bold block">DESCRIPTION & AUDIT FINDINGS</span>
              <p className="text-xs text-slate-200 leading-relaxed bg-[#0b0f19] p-3 rounded-xl border border-slate-800">
                {activeModalPrinciple.description}
              </p>
            </div>

            {/* On Screen Evidence */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-400 font-bold block">ON SCREEN EVIDENCE</span>
              <p className="text-xs font-mono text-emerald-300 bg-emerald-950/40 p-3 rounded-xl border border-emerald-900/60">
                {activeModalPrinciple.evidenceOnScreen}
              </p>
            </div>

            {/* Strategic Opportunity */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-400 font-bold block">STRATEGIC OPTIMIZATION OPPORTUNITY</span>
              <p className="text-xs text-amber-300 bg-amber-950/30 p-3 rounded-xl border border-amber-900/40 leading-relaxed">
                {activeModalPrinciple.opportunity}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
