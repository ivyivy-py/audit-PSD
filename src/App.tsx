import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OverviewHomeView } from './components/OverviewHomeView';
import { MockScreenFreshMart } from './components/MockScreenFreshMart';
import { MockScreenHDBCalculator } from './components/MockScreenHDBCalculator';
import { MockScreenMySGHousing } from './components/MockScreenMySGHousing';
import { TeardownDetailPanel } from './components/TeardownDetailPanel';
import { PSD28MatrixView } from './components/PSD28MatrixView';
import { ComparativeScorecardView } from './components/ComparativeScorecardView';
import { PresenterToolbar } from './components/PresenterToolbar';

import { freshmartSurface } from './data/freshmartSurface';
import { hdbCalculatorSurface } from './data/hdbCalculatorSurface';
import { mySgHousingSurface } from './data/mySgHousingSurface';
import { AuditPoint } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'overview' | 'surfaces' | 'psd28' | 'scorecard'>('surfaces');
  const [currentSurfaceIndex, setCurrentSurfaceIndex] = useState<number>(0);
  const surfaces = [freshmartSurface, hdbCalculatorSurface, mySgHousingSurface];
  const currentSurface = surfaces[currentSurfaceIndex];

  // Active point selected on the active surface
  const [selectedPointId, setSelectedPointId] = useState<number>(currentSurface.auditPoints[0].id);
  const [showClickPoints, setShowClickPoints] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [presenterMode, setPresenterMode] = useState<boolean>(false);

  // Sync selectedPointId when switching surface
  useEffect(() => {
    setSelectedPointId(currentSurface.auditPoints[0].id);
  }, [currentSurfaceIndex]);

  const selectedPoint =
    currentSurface.auditPoints.find((p) => p.id === selectedPointId) || currentSurface.auditPoints[0];

  // Keyboard navigation for presentation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight') {
        const currIdx = currentSurface.auditPoints.findIndex((p) => p.id === selectedPointId);
        if (currIdx < currentSurface.auditPoints.length - 1) {
          setSelectedPointId(currentSurface.auditPoints[currIdx + 1].id);
        } else {
          // Wrap around or go to next surface
          if (currentSurfaceIndex < surfaces.length - 1) {
            setCurrentSurfaceIndex(currentSurfaceIndex + 1);
          } else {
            setSelectedPointId(currentSurface.auditPoints[0].id);
          }
        }
      } else if (e.key === 'ArrowLeft') {
        const currIdx = currentSurface.auditPoints.findIndex((p) => p.id === selectedPointId);
        if (currIdx > 0) {
          setSelectedPointId(currentSurface.auditPoints[currIdx - 1].id);
        } else {
          if (currentSurfaceIndex > 0) {
            setCurrentSurfaceIndex(currentSurfaceIndex - 1);
          } else {
            setSelectedPointId(currentSurface.auditPoints[currentSurface.auditPoints.length - 1].id);
          }
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setShowClickPoints((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSurface, selectedPointId, currentSurfaceIndex, surfaces.length]);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between selection:bg-sky-500 selection:text-slate-950 font-sans">
      
      {/* Top Header Navbar */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        showClickPoints={showClickPoints}
        setShowClickPoints={setShowClickPoints}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        presenterMode={presenterMode}
        setPresenterMode={setPresenterMode}
      />

      {/* Main Content View Area */}
      <main className="flex-1 p-4 md:p-6 max-w-[1600px] w-full mx-auto">
        
        {/* TAB 1: OVERVIEW / HOME */}
        {currentTab === 'overview' && (
          <OverviewHomeView
            onStartLecture={() => {
              setCurrentTab('surfaces');
              setCurrentSurfaceIndex(0);
            }}
            onOpenPSD28={() => setCurrentTab('psd28')}
          />
        )}

        {/* TAB 2: TEARDOWN SURFACES (Main Presentation Engine like image_2637.jpg) */}
        {currentTab === 'surfaces' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Interactive Mock Screen with Overlay Click Badges (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              {currentSurface.mockType === 'freshmart' && (
                <MockScreenFreshMart
                  auditPoints={currentSurface.auditPoints}
                  selectedPointId={selectedPointId}
                  onSelectPoint={(p) => setSelectedPointId(p.id)}
                  showClickPoints={showClickPoints}
                />
              )}

              {currentSurface.mockType === 'hdb_calculator' && (
                <MockScreenHDBCalculator
                  auditPoints={currentSurface.auditPoints}
                  selectedPointId={selectedPointId}
                  onSelectPoint={(p) => setSelectedPointId(p.id)}
                  showClickPoints={showClickPoints}
                />
              )}

              {currentSurface.mockType === 'mysghousing' && (
                <MockScreenMySGHousing
                  auditPoints={currentSurface.auditPoints}
                  selectedPointId={selectedPointId}
                  onSelectPoint={(p) => setSelectedPointId(p.id)}
                  showClickPoints={showClickPoints}
                />
              )}
            </div>

            {/* Right Column: Active Teardown Detail Panel (7 cols) */}
            <div className="lg:col-span-7">
              <TeardownDetailPanel
                surface={currentSurface}
                selectedPoint={selectedPoint}
                onSelectPoint={(p) => setSelectedPointId(p.id)}
              />
            </div>

          </div>
        )}

        {/* TAB 3: 28 PSD PRINCIPLES MATRIX */}
        {currentTab === 'psd28' && <PSD28MatrixView />}

        {/* TAB 4: COMPARATIVE SCORECARD & ROADMAP */}
        {currentTab === 'scorecard' && <ComparativeScorecardView />}

      </main>

      {/* Bottom Presenter Toolbar */}
      {currentTab === 'surfaces' && (
        <PresenterToolbar
          surfaces={surfaces}
          currentSurfaceIndex={currentSurfaceIndex}
          onSelectSurfaceIndex={setCurrentSurfaceIndex}
          selectedPointBadgeNumber={selectedPoint.badgeNumber}
          totalPointsOnSurface={currentSurface.auditPoints.length}
        />
      )}

    </div>
  );
}
