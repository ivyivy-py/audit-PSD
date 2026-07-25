import React from 'react';
import { ChevronLeft, ChevronRight, Layers, Keyboard, Fullscreen } from 'lucide-react';
import { TeardownSurface } from '../types';

interface PresenterToolbarProps {
  surfaces: TeardownSurface[];
  currentSurfaceIndex: number;
  onSelectSurfaceIndex: (index: number) => void;
  selectedPointBadgeNumber: number;
  totalPointsOnSurface: number;
}

export const PresenterToolbar: React.FC<PresenterToolbarProps> = ({
  surfaces,
  currentSurfaceIndex,
  onSelectSurfaceIndex,
  selectedPointBadgeNumber,
  totalPointsOnSurface,
}) => {
  const currentSurface = surfaces[currentSurfaceIndex];

  const handlePrevSurface = () => {
    if (currentSurfaceIndex > 0) {
      onSelectSurfaceIndex(currentSurfaceIndex - 1);
    } else {
      onSelectSurfaceIndex(surfaces.length - 1);
    }
  };

  const handleNextSurface = () => {
    if (currentSurfaceIndex < surfaces.length - 1) {
      onSelectSurfaceIndex(currentSurfaceIndex + 1);
    } else {
      onSelectSurfaceIndex(0);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="bg-[#0b0f19]/95 border-t border-slate-800/80 px-4 py-2.5 text-slate-100 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-40 backdrop-blur-md">
      
      {/* Left: Prev / Next Surface Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handlePrevSurface}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#131b2e] hover:bg-slate-800 text-xs font-mono font-medium text-slate-300 border border-slate-800 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Prev surface</span>
        </button>

        {/* Dropdown Surface Selection */}
        <div className="relative">
          <select
            value={currentSurfaceIndex}
            onChange={(e) => onSelectSurfaceIndex(Number(e.target.value))}
            className="bg-[#131b2e] border border-slate-800 text-slate-200 text-xs font-mono rounded-lg px-3 py-1.5 focus:outline-none focus:border-sky-400 font-bold"
          >
            {surfaces.map((surf, idx) => (
              <option key={surf.id} value={idx}>
                Surface {idx + 1}: {surf.title}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleNextSurface}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-xs font-mono font-bold text-slate-950 transition shadow-md shadow-sky-950"
        >
          <span className="hidden sm:inline">Next surface</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Middle: Progress Indicator */}
      <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
        <span className="bg-[#131b2e] px-2.5 py-1 rounded-md border border-slate-800">
          Surface <strong className="text-white">{currentSurfaceIndex + 1}</strong> of {surfaces.length}
        </span>
        <span className="hidden md:inline bg-sky-950/50 text-sky-300 px-2.5 py-1 rounded-md border border-sky-900">
          Click Point <strong className="text-white">#{selectedPointBadgeNumber}</strong> of {totalPointsOnSurface}
        </span>
      </div>

      {/* Right: Keyboard Shortcuts & Fullscreen */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
        <div className="hidden lg:flex items-center gap-2 bg-[#131b2e]/80 px-3 py-1 rounded-md border border-slate-800 text-[11px]">
          <Keyboard className="w-3.5 h-3.5 text-sky-400" />
          <span>[←/→] Navigate Points</span>
          <span className="text-slate-600">|</span>
          <span>[Space] Toggle Badges</span>
        </div>

        <button
          onClick={toggleFullscreen}
          className="p-1.5 bg-[#131b2e] hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white border border-slate-800 transition"
          title="Toggle Fullscreen Mode"
        >
          <Fullscreen className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
