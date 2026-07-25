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
    <div className="space-y-6 font-sans text-slate-800">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="max-w-3xl space-y-2 relative z-10">
          <span className="text-xs font-mono tracking-widest text-sky-700 font-bold uppercase bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-md">
            OINAS-KUKKONEN & HARJUMAA (2009) FRAMEWORK
          </span>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            28 Persuasive System Design (PSD) Principles Audit
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Comprehensive evaluation of the Singles HDB Housing Calculator across the 4 core dimensions of Persuasive Technology: Primary Task Support, Dialogue Support, System Credibility, and Social Support.
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white font-bold shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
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
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-500"
          >
            <option value="All">All Ratings</option>
            <option value="HIGH">High Rating</option>
            <option value="MED">Med Rating</option>
            <option value="LOW">Low Rating</option>
          </select>

          {/* Search input */}
          <div className="relative w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter principles..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500"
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
            className="bg-white border border-slate-200 hover:border-sky-500 rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md flex flex-col justify-between space-y-3 group shadow-xs"
          >
            <div>
              {/* Header: Number Badge & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-sky-700 font-mono font-bold text-xs flex items-center justify-center border border-slate-200 group-hover:bg-sky-600 group-hover:text-white transition">
                  #{item.number}
                </span>

                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase border ${
                    item.rating === 'HIGH'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : item.rating === 'MED'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-rose-50 text-rose-800 border-rose-200'
                  }`}
                >
                  {item.rating} ({item.score})
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition">
                {item.name}
              </h3>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                {item.category.replace(' Principles', '')}
              </p>

              {/* Description */}
              <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Evidence Footer */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-[11px]">
              <span className="text-[9px] font-mono uppercase text-slate-400 block mb-0.5">ON SCREEN EVIDENCE</span>
              <span className="text-slate-700 font-mono line-clamp-1">{item.evidenceOnScreen}</span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DETAILED VIEW FOR SELECTED PRINCIPLE */}
      {activeModalPrinciple && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative font-sans text-slate-800">
            
            <button
              onClick={() => setActiveModalPrinciple(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 bg-slate-100 p-1.5 rounded-lg text-xs border border-slate-200"
            >
              ✕ Close
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 shadow-md">
                #{activeModalPrinciple.number}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{activeModalPrinciple.name}</h3>
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded border ${
                      activeModalPrinciple.rating === 'HIGH'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : activeModalPrinciple.rating === 'MED'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {activeModalPrinciple.rating} ({activeModalPrinciple.score})
                  </span>
                </div>
                <p className="text-xs font-mono text-sky-700 mt-1">{activeModalPrinciple.category}</p>
              </div>
            </div>

            <div className="border-t border-slate-200" />

            {/* Description */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-500 font-bold block">DESCRIPTION & AUDIT FINDINGS</span>
              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {activeModalPrinciple.description}
              </p>
            </div>

            {/* On Screen Evidence */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-500 font-bold block">ON SCREEN EVIDENCE</span>
              <p className="text-xs font-mono text-emerald-900 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                {activeModalPrinciple.evidenceOnScreen}
              </p>
            </div>

            {/* Strategic Opportunity */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-slate-500 font-bold block">STRATEGIC OPTIMIZATION OPPORTUNITY</span>
              <p className="text-xs text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200 leading-relaxed">
                {activeModalPrinciple.opportunity}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
