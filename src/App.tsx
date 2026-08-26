/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Intro from './components/Intro';
import ChapterRenderer from './components/ChapterRenderer';
import AuditForms from './components/AuditForms';
import QuickTools from './components/QuickTools';
import ReferencesView from './components/ReferencesView';
import { allChapters } from './data/manualContent';

export default function App() {
  const [activeTab, setActiveTab] = useState<'intro' | 'manual' | 'forms' | 'tools' | 'references'>('intro');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('chap-1');

  const selectedChapter = allChapters.find((chap) => chap.id === selectedChapterId) || allChapters[0];

  const handleStartGuide = () => {
    setActiveTab('manual');
    setSelectedChapterId('chap-1');
  };

  const handleSelectChapterFromIntro = (id: string) => {
    setSelectedChapterId(id);
    setActiveTab('manual');
  };

  useEffect(() => {
    // Scroll the desktop viewport container to the top
    const viewport = document.getElementById('main-content-viewport');
    if (viewport) {
      viewport.scrollTop = 0;
    }
    // Scroll window to top for mobile
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, selectedChapterId]);

  return (
    <div id="app-root-layout" className="min-h-screen bg-natural-bg flex flex-col lg:flex-row font-sans text-natural-text selection:bg-natural-accent/20">
      {/* Sidebar Navigation - Handles desktop side and mobile overlay drawers */}
      <Sidebar
        selectedChapterId={selectedChapterId}
        onSelectChapter={setSelectedChapterId}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main content viewport */}
      <main id="main-content-viewport" className="flex-1 w-full lg:max-h-screen overflow-y-auto custom-scrollbar flex flex-col p-4 md:p-8 lg:p-12 space-y-6">
        
        {/* Header Ribbon / Status line (Hiding absolute telemetry to avoid AI slop/decorations) */}
        <div className="flex justify-between items-center sm:hidden pb-1 border-b border-natural-border/30">
          <span className="text-[10px] text-natural-accent font-extrabold uppercase tracking-wide">
            Manual de Diretrizes TEAmparo
          </span>
          <span className="text-[10px] text-natural-accent bg-natural-warm/80 px-2.5 py-0.5 rounded-full font-bold">
            Unimed Natal
          </span>
        </div>

        {/* Content routing switcher */}
        <div id="viewport-container" className="flex-1 max-w-5xl mx-auto w-full space-y-6">
          {activeTab === 'intro' && (
            <Intro onStartGuide={handleStartGuide} onSelectChapter={handleSelectChapterFromIntro} />
          )}

          {activeTab === 'manual' && (
            <ChapterRenderer 
              chapter={selectedChapter} 
              onSelectChapter={setSelectedChapterId}
              onSelectTab={setActiveTab}
            />
          )}

          {activeTab === 'forms' && (
            <AuditForms />
          )}

          {activeTab === 'tools' && (
            <QuickTools />
          )}

          {activeTab === 'references' && (
            <ReferencesView />
          )}
        </div>

        {/* Compact, humble, human-centered footer */}
        <footer className="max-w-5xl mx-auto w-full pt-8 pb-4 text-center border-t border-natural-border/40 flex flex-col sm:flex-row items-center justify-between text-natural-text/60 text-[10px] gap-2">
          <span>Unimed Natal — Cooperativa de Trabalho Médico — Registro ANS nº 33559-2</span>
          <span>Manual de Diretrizes e Boas Práticas — Edição Digital 2026.</span>
        </footer>
      </main>
    </div>
  );
}
