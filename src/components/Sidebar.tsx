/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Chapter } from '../types';
import { 
  BookOpen, 
  Settings, 
  FileText, 
  Compass, 
  CheckSquare, 
  Search, 
  FolderLock, 
  Menu, 
  X,
  Stethoscope,
  ShieldCheck,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { allChapters, searchManual } from '../data/manualContent';

interface Props {
  selectedChapterId: string;
  onSelectChapter: (id: string) => void;
  activeTab: 'manual' | 'forms' | 'tools' | 'intro' | 'references';
  onSelectTab: (tab: 'manual' | 'forms' | 'tools' | 'intro' | 'references') => void;
}

export default function Sidebar({ 
  selectedChapterId, 
  onSelectChapter, 
  activeTab, 
  onSelectTab 
}: Props) {
  const [isOpenMobile, setIsOpenMobile] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const [chapterListExpanded, setChapterListExpanded] = useState<boolean>(true);

  const searchResults = searchManual(searchQuery);

  const handleSearchResultClick = (chapId: string) => {
    onSelectTab('manual');
    onSelectChapter(chapId);
    setShowSearchResults(false);
    setSearchQuery('');
    setIsOpenMobile(false);
    // Scroll to check context
    const container = document.getElementById(`chapter-body-${chapId}`);
    if (container) {
      container.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (id: string) => {
    onSelectTab('manual');
    onSelectChapter(id);
    setIsOpenMobile(false);
  };

  const handleSelectTab = (tab: 'manual' | 'forms' | 'tools' | 'intro' | 'references') => {
    onSelectTab(tab);
    setIsOpenMobile(false);
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div id="mobile-sidebar-bar" className="lg:hidden bg-[#E7E9EB] p-4 text-[#212529] flex items-center justify-between sticky top-0 z-40 shadow-sm border-b border-[#CFD2D6]">
        <div className="flex items-center gap-2">
          <img 
            src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=23005497&t=1781655811412" 
            alt="Unimed Natal" 
            className="h-8 w-auto object-contain select-none filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]"
            referrerPolicy="no-referrer"
          />
          <div className="text-left leading-none pl-1">
            <span className="block font-black text-[10px] uppercase tracking-widest text-[#20563D] mb-0.5">TEAmparo</span>
            <span className="font-extrabold text-[10px] text-[#212529]/80">Guia de Diretrizes</span>
          </div>
        </div>
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          className="p-1.5 hover:bg-white/40 rounded-lg text-[#212529] transition"
        >
          {isOpenMobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Main Container */}
      <div
        id="sidebar-container-fluid"
        className={`fixed inset-y-0 left-0 w-80 bg-[#E7E9EB] text-[#212529] z-50 transform lg:translate-x-0 lg:static transition-transform duration-300 ease-in-out border-r border-[#CFD2D6] flex flex-col h-full ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Branding */}
        <div className="p-6 pb-5 border-b border-[#CFD2D6] text-left bg-white/20 flex flex-col gap-3">
          <img 
            src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=23005497&t=1781655811412" 
            alt="Unimed Natal" 
            className="h-10 w-auto object-contain self-start select-none filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="block text-[10px] uppercase tracking-[0.15em] font-bold text-[#20563D] mb-0.5">Programa TEAmparo</span>
            <h1 className="text-lg font-serif italic font-bold leading-tight text-[#212529]">Guia de Diretrizes</h1>
            <span className="block text-[9px] text-[#212529]/60 uppercase tracking-widest font-semibold mt-0.5">Unimed Natal 2026</span>
          </div>
        </div>

        {/* Search Engine Input */}
        <div className="p-4 border-b border-[#CFD2D6] relative z-30">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#20563D]/60" />
            <input
              id="sidebar-search-term"
              type="text"
              placeholder="Pesquisar diretrizes..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(e.target.value.trim() !== '');
              }}
              onFocus={() => setShowSearchResults(searchQuery.trim() !== '')}
              className="w-full bg-white/40 border border-[#CFD2D6] rounded-xl py-2 pl-9 pr-4 text-xs text-[#212529] focus:outline-none focus:ring-1 focus:ring-[#20563D] focus:bg-white placeholder-[#20563D]/50 font-semibold transition-all"
            />
            {searchQuery && (
              <button
                id="clear-search-sidebar"
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchResults(false);
                }}
                className="absolute right-2.5 top-2.5 text-xs text-[#20563D] hover:text-[#212529] font-bold"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Search Dropdown Overlay */}
          {showSearchResults && (
            <div className="absolute left-4 right-4 mt-2 bg-[#F5F6F7] border border-[#CFD2D6] rounded-xl shadow-xl max-h-64 overflow-y-auto divide-y divide-[#CFD2D6]/80 z-50">
              <div className="p-2.5 bg-[#EAECEE] text-[10px] uppercase tracking-wider text-[#20563D] font-extrabold flex justify-between items-center">
                <span>Resultados ({searchResults.length})</span>
                <button
                  id="close-search-dropdown"
                  onClick={() => setShowSearchResults(false)}
                  className="text-slate-500 hover:text-black"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              {searchResults.length > 0 ? (
                searchResults.map((res, idx) => (
                  <div
                    id={`result-sidebar-cell-${idx}`}
                    key={idx}
                    onClick={() => handleSearchResultClick(res.chapterId)}
                    className="p-3 text-left hover:bg-[#EAECEE]/50 cursor-pointer transition space-y-1 select-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] bg-[#E7E9EB] text-[#20563D] font-bold px-1.5 py-0.5 rounded border border-[#CFD2D6]/20 leading-none">
                        Cap. {res.chapterNumber}
                      </span>
                      <span className="text-[9px] text-gray-500 font-mono capitalize">
                        {res.type}
                      </span>
                    </div>
                    <span className="block text-xs font-bold text-[#212529] truncate">
                      {res.subsectionTitle || res.chapterTitle}
                    </span>
                    <p className="text-[10px] text-[#212529]/70 leading-relaxed truncate font-medium">
                      {res.matchedText}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-gray-500 text-xs font-medium">
                  Nenhum trecho ou capítulo encontrado.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Nav links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 text-left custom-scrollbar">
          {/* Main sections */}
          <div className="space-y-1.5 flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-[#20563D] font-extrabold px-3 mb-1">Início</span>
            <button
              id="menu-btn-intro"
              onClick={() => handleSelectTab('intro')}
              className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition text-xs font-bold border border-transparent select-none ${
                activeTab === 'intro' 
                  ? 'bg-white/50 border-white/80 shadow-xs text-[#212529] font-extrabold' 
                  : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/30'
              }`}
            >
              <Compass className="h-4 w-4 text-[#20563D]" />
              <span>Apresentação & Créditos</span>
            </button>
            <button
              id="menu-btn-tools"
              onClick={() => handleSelectTab('tools')}
              className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition text-xs font-bold border border-transparent select-none ${
                activeTab === 'tools' 
                  ? 'bg-white/50 border-white/80 shadow-xs text-[#212529] font-extrabold' 
                  : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/30'
              }`}
            >
              <Settings className="h-4 w-4 text-[#20563D]" />
              <span>Ferramentas de Apoio</span>
            </button>
            <button
              id="menu-btn-forms"
              onClick={() => handleSelectTab('forms')}
              className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition text-xs font-bold border border-transparent select-none ${
                activeTab === 'forms' 
                  ? 'bg-white/50 border-white/80 shadow-xs text-[#212529] font-extrabold' 
                  : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/30'
              }`}
            >
              <FileText className="h-4 w-4 text-[#20563D]" />
              <span>Anexos & Formulários</span>
            </button>
            <button
              id="menu-btn-references"
              onClick={() => handleSelectTab('references')}
              className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition text-xs font-bold border border-transparent select-none ${
                activeTab === 'references' 
                  ? 'bg-white/50 border-white/80 shadow-xs text-[#212529] font-extrabold' 
                  : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/30'
              }`}
            >
              <BookOpen className="h-4 w-4 text-[#20563D]" />
              <span>Referências Bibliográficas</span>
            </button>
          </div>

          {/* Collapsible Manual Chapter Navigation */}
          <div className="space-y-1.5 flex flex-col">
            <button
              id="btn-collapse-chapters"
              onClick={() => setChapterListExpanded(!chapterListExpanded)}
              className="text-[10px] uppercase tracking-wider text-[#20563D] font-extrabold px-3 flex items-center justify-between w-full hover:text-[#212529] transition select-none mt-2"
            >
              <span>Capítulos do Manual</span>
              {chapterListExpanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
            </button>

            {chapterListExpanded && (
              <div className="space-y-1 pt-1 pl-1 max-h-[380px] overflow-y-auto custom-scrollbar flex flex-col pr-1">
                {allChapters.map((chap) => {
                  const isChapActive = activeTab === 'manual' && selectedChapterId === chap.id;
                  return (
                    <button
                      id={`menu-chap-${chap.id}`}
                      key={chap.id}
                      onClick={() => handleSelectChapter(chap.id)}
                      className={`w-full py-2 px-2.5 rounded-xl text-left flex items-start gap-2.5 transition border border-transparent select-none ${
                        isChapActive
                          ? 'bg-white/50 text-[#212529] font-extrabold border-white/80 shadow-xs'
                          : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/20'
                      }`}
                    >
                      <span className={`text-[10px] font-extrabold font-mono px-1.5 py-0.5 rounded leading-none shrink-0 mt-0.5 ${
                        isChapActive 
                          ? 'bg-[#20563D] text-white shadow-xs' 
                          : 'bg-white/80 border border-[#CFD2D6] text-[#20563D]'
                      }`}>
                        {chap.number}
                      </span>
                      <span className="text-xs truncate">{chap.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Progress Indicator */}
        <div className="px-6 py-4 border-t border-[#CFD2D6]/55 bg-white/10">
          {(() => {
            const currentChapterIndex = allChapters.findIndex(c => c.id === selectedChapterId);
            const progressPercent = activeTab === 'manual' 
              ? Math.max(5, Math.round(((currentChapterIndex + 1) / allChapters.length) * 100)) 
              : activeTab === 'intro' ? 0 : activeTab === 'tools' ? 60 : 100;
            return (
              <div id="sidebar-progress-box">
                <div className="w-full h-1.5 bg-[#CFD2D6] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#20563D] rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-[10px] uppercase font-bold text-[#212529]/60">
                  <span>Progresso do Manual</span>
                  <span>{progressPercent}%</span>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Footer legal credits */}
        <div className="p-6 border-t border-[#CFD2D6] text-left bg-white/20 text-[10px] text-[#212529]/60 flex flex-col gap-1.5">
          <span className="font-bold flex items-center gap-1.5 text-[#20563D]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#20563D]" />
            Vias Reguladas ANS & ANVISA
          </span>
          <span>Unimed Natal - Todos os direitos reservados.</span>
        </div>
      </div>

      {/* Slide-out Overlay for Mobile */}
      {isOpenMobile && (
        <div
          id="sidebar-overlay-mobile"
          onClick={() => setIsOpenMobile(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-45 lg:hidden animate-fade-in"
        />
      )}
    </>
  );
}
