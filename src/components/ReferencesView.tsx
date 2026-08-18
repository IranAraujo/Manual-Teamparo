/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { referencesList } from '../data/manualContent';
import { 
  BookOpen, 
  Search, 
  FileText, 
  Scale, 
  ShieldCheck, 
  Award, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function ReferencesView() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Categorize references based on keywords
  const getCategory = (ref: string): 'ans' | 'leis' | 'saude' | 'clinica' => {
    const lower = ref.toLowerCase();
    if (lower.includes('ans') || lower.includes('resolução normativa')) {
      return 'ans';
    } else if (lower.includes('lei nº') || lower.includes('líder') || lower.includes('constituição') || lower.includes('estatuto')) {
      return 'leis';
    } else if (lower.includes('ministério da saúde') || lower.includes('anvisa') || lower.includes('portaria') || lower.includes('protocolo')) {
      return 'saude';
    } else {
      return 'clinica';
    }
  };

  const categories = [
    { id: 'all', label: 'Todas as Referências', icon: BookOpen, count: referencesList.length },
    { id: 'leis', label: 'Legislação Federal', icon: Scale, count: referencesList.filter(r => getCategory(r) === 'leis').length },
    { id: 'ans', label: 'Resoluções da ANS', icon: ShieldCheck, count: referencesList.filter(r => getCategory(r) === 'ans').length },
    { id: 'saude', label: 'Ministério da Saúde / ANVISA', icon: FileText, count: referencesList.filter(r => getCategory(r) === 'saude').length },
    { id: 'clinica', label: 'Conselhos & Literatura Científica', icon: Award, count: referencesList.filter(r => getCategory(r) === 'clinica').length },
  ];

  const filteredReferences = referencesList.filter(ref => {
    const matchesSearch = ref.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || getCategory(ref) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getRefBadge = (ref: string) => {
    const cat = getCategory(ref);
    switch (cat) {
      case 'leis':
        return <span className="bg-amber-50 text-amber-800 border border-amber-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Lei Federal</span>;
      case 'ans':
        return <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">ANS</span>;
      case 'saude':
        return <span className="bg-blue-50 text-blue-800 border border-blue-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">MS / ANVISA</span>;
      case 'clinica':
        return <span className="bg-purple-50 text-purple-800 border border-purple-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Científico / Conselho</span>;
    }
  };

  return (
    <div id="references-view-container" className="space-y-6 animate-fade-in text-left">
      
      {/* Editorial Title Banner */}
      <div className="bg-[#E7E9EB] p-8 rounded-[32px] text-natural-text relative overflow-hidden border border-[#CFD2D6]">
        <div className="absolute right-0 bottom-0 opacity-15 -mr-16 -mb-16">
          <BookOpen className="h-64 w-64 text-[#20563D]" />
        </div>

        <div className="relative z-10 space-y-3">
          <span className="inline-block bg-[#20563D] text-white text-xs font-extrabold uppercase tracking-wide px-3.5 py-1.5 rounded-full border border-transparent">
            Seção de Conformidade Técnica
          </span>
          <h1 className="text-3xl font-serif italic font-bold tracking-tight md:text-4xl leading-tight text-natural-text mt-3">
            Referências Bibliográficas
          </h1>
          <p className="text-natural-text/80 text-sm max-w-3xl leading-relaxed mt-2.5 font-medium">
            Respaldos normativos, diretrizes assistenciais da ANS, regulamentos sanitários da ANVISA e bases científicas de fonoaudiologia, psicologia e terapia ocupacional que fundamentam este manual.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Side Category Navigation */}
        <div className="lg:col-span-1 space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#20563D] px-3.5 block mb-2">
            Categorias de Respaldo
          </span>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 gap-1.5 scrollbar-thin">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`py-2 px-3.5 rounded-xl text-left text-xs font-bold transition flex items-center justify-between gap-3 shrink-0 select-none border border-transparent ${
                    isActive 
                      ? 'bg-white border-[#CFD2D6] shadow-xs text-[#212529] font-extrabold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-[#20563D]' : 'text-slate-400'}`} />
                    <span>{cat.label}</span>
                  </div>
                  <span className={`text-[10px] ml-1 px-1.5 py-0.5 rounded-md leading-none ${
                    isActive ? 'bg-[#20563D] text-white' : 'bg-[#EFF1F2] text-slate-500 font-semibold'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side References List Display */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Interactive Search Tool */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#20563D]/60" />
            <input
              id="ref-library-search"
              type="text"
              placeholder="Pesquisar por autores, termos assistenciais ou atos jurídicos (ex: RN 539, Autismo)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#CFD2D6] rounded-2xl py-2.5 pl-10 pr-4 text-xs text-[#212529] focus:outline-none focus:ring-1 focus:ring-[#20563D] placeholder-[#20563D]/50 font-semibold transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-3 text-xs font-extrabold text-[#20563D] hover:text-slate-900"
              >
                Limpar
              </button>
            )}
          </div>

          {/* References List Grid */}
          <div className="space-y-3">
            {filteredReferences.length > 0 ? (
              filteredReferences.map((ref, index) => (
                <div 
                  id={`ref-item-${index}`}
                  key={index}
                  className="bg-white p-5 rounded-2xl border border-[#CFD2D6] hover:border-[#20563D]/20 hover:shadow-xs transition duration-200 flex flex-col justify-between gap-3 text-left"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          #{index + 1}
                        </span>
                        {getRefBadge(ref)}
                      </div>
                      <p className="text-slate-800 text-xs font-semibold leading-relaxed pt-1.5">
                        {ref}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500 font-semibold">
                    <span className="flex items-center gap-1">
                      <Scale className="h-3.5 w-3.5 text-slate-400" />
                      Auditoria de Validez Legal Natal / RN
                    </span>
                    <a 
                      href={`https://www.google.com/search?q=${encodeURIComponent(ref)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#20563D] hover:underline flex items-center gap-1"
                    >
                      Buscar no Google
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-[#CFD2D6] p-12 text-center text-slate-500 font-bold text-xs">
                Nenhuma referência encontrada para os filtros atuais. Experimente apagar termos da busca ou mudar a categoria.
              </div>
            )}
          </div>

          {/* Scientific quality seal callout */}
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-[#20563D] mt-0.5 shrink-0" />
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#20563D] block">Fidelidade às Práticas Baseadas em Evidências</span>
              <p className="text-[10px] text-emerald-800 font-semibold leading-relaxed">
                As referências listadas amparam o desenvolvimento de diretrizes terapêuticas focadas na excelência ética e científica, assegurando que o programa TEAmparo cumpra as exigências do Rol de Procedimentos da ANS e da legislação sanitária ativa.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
