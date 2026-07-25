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
    <div className="bg-white/95 border-t border-slate-200 px-4 py-2.5 text-slate-800 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-40 backdrop-blur-md shadow-lg">
      
      {/* Left: Prev / Next Surface Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handlePrevSurface}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 border border-slate-200 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Prev surface</span>
        </button>

        {/* Dropdown Surface Selection */}
        <div className="relative">
          <select
            value={currentSurfaceIndex}
            onChange={(e) => onSelectSurfaceIndex(Number(e.target.value))}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-mono rounded-lg px-3 py-1.5 focus:outline-none focus:border-sky-500 font-bold"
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
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-mono font-bold text-white transition shadow-sm"
        >
          <span className="hidden sm:inline">Next surface</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Middle: Progress Indicator */}
      <div className="flex items-center gap-3 text-xs font-mono text-slate-600">
        <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
          Surface <strong className="text-slate-900">{currentSurfaceIndex + 1}</strong> of {surfaces.length}
        </span>
        <span className="hidden md:inline bg-sky-50 text-sky-800 px-2.5 py-1 rounded-md border border-sky-200">
          Click Point <strong className="text-sky-950">#{selectedPointBadgeNumber}</strong> of {totalPointsOnSurface}
        </span>
      </div>

      {/* Right: Keyboard Shortcuts & Fullscreen */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
        <div className="hidden lg:flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-md border border-slate-200 text-[11px]">
          <Keyboard className="w-3.5 h-3.5 text-sky-600" />
          <span>[←/→] Navigate Points</span>
          <span className="text-slate-300">|</span>
          <span>[Space] Toggle Badges</span>
        </div>

        <button
          onClick={toggleFullscreen}
          className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 hover:text-slate-900 border border-slate-200 transition"
          title="Toggle Fullscreen Mode"
        >
          <Fullscreen className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
