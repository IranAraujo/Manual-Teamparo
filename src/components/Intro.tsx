/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  directorateAndCredits,
  allChapters
} from '../data/manualContent';
import { 
  Award, 
  Users, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Building,
  CheckCircle,
  Stethoscope,
  BookOpen,
  ArrowRight,
  Sparkles,
  Layers,
  Filter
} from 'lucide-react';

interface Props {
  onStartGuide: () => void;
  onSelectChapter?: (id: string) => void;
}

export default function Intro({ onStartGuide, onSelectChapter }: Props) {
  const [showAuthors, setShowAuthors] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos os Capítulos (22)' },
    { id: 'gestao', label: 'Gestão & Diretrizes' },
    { id: 'clinica', label: 'Assistência & Cuidado' },
    { id: 'familia', label: 'Família & Inclusão' },
    { id: 'regulacao', label: 'Regulação & Auditoria' }
  ];

  const getChapterCategory = (num: number | string): string => {
    const n = typeof num === 'string' ? parseInt(num, 10) : num;
    if (n >= 1 && n <= 5) return 'gestao';
    if (n >= 6 && n <= 11) return 'familia';
    if (n >= 12 && n <= 17) return 'regulacao';
    return 'clinica';
  };

  const filteredChapters = allChapters.filter(chap => {
    if (selectedCategory === 'all') return true;
    return getChapterCategory(chap.number) === selectedCategory;
  });

  return (
    <div id="intro-panel" className="space-y-10 animate-fade-in text-left">
      {/* Visual Brand Welcome Hero with Featured Image */}
      <div className="bg-[#EAECEE] p-6 sm:p-8 md:p-12 rounded-[32px] text-[#212529] relative overflow-hidden shadow-sm border border-[#CFD2D6]">
        {/* Decorative circle vectors */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-[#20563D]/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-60 h-60 bg-[#49705E]/10 rounded-full blur-2xl opacity-50 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="inline-block bg-white/70 backdrop-blur-xs text-[#212529] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-[#CFD2D6]/50 shadow-xs">
                Gestão 2025-2028
              </span>
              <span className="inline-block bg-[#20563D] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                Programa TEAmparo
              </span>
              <span className="inline-block bg-[#143D2A] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                Qualidade &amp; Boas Práticas
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif italic font-bold tracking-tight leading-tight text-[#212529]">
              Manual de Diretrizes e Boas Práticas
            </h1>
            
            <p className="text-[#212529]/85 text-sm md:text-base leading-relaxed font-medium">
              Guia regulado e normativo para prestadores de terapias especializadas em assistência a pessoas neurodivergentes de Natal/RN. Estruturado com ilustrações exclusivas, ferramentas de cálculo e conformidade com os preceitos da ANS e ANVISA.
            </p>

            <div className="flex gap-3 pt-2 flex-wrap items-center">
              <button
                id="btn-start-reading"
                type="button"
                onClick={onStartGuide}
                className="py-3.5 px-8 bg-[#20563D] hover:bg-[#143D2A] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg rounded-full active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Navegar pelos Capítulos</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a 
                href="#galeria-capitulos" 
                className="py-3.5 px-6 bg-white/80 hover:bg-white text-[#20563D] text-xs font-bold uppercase tracking-wider rounded-full border border-[#CFD2D6] transition-all flex items-center gap-2 shadow-xs"
              >
                <Layers className="h-4 w-4" />
                <span>Explorar Galeria (22 Capítulos)</span>
              </a>
            </div>
          </div>

          {/* Right Hero Image Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-white group">
              <img 
                src="/illustrations/intro_hero.jpg" 
                alt="Manual TEAmparo Boas Práticas"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="bg-[#20563D]/90 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                  Cuidado Multidisciplinar
                </span>
                <p className="text-[11px] font-semibold text-white/90 mt-1 leading-snug">
                  Excelência e humanização na atenção a pessoas neurodivergentes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Operational Figures Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-[#212529] font-serif italic font-bold text-2xl border-b border-[#CFD2D6] pb-2 flex items-center gap-2">
          <Award className="h-6 w-6 text-[#20563D]" />
          Figuras Operacionais Chave para as Clínicas
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px] hover:border-[#20563D] transition-colors">
            <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Tolerância Máxima</span>
            <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">Até 25%</span>
            <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
              De atraso admitido exclusivamente na primeira hora de sessões de bloco consecutivas.
            </span>
          </div>
          <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px] hover:border-[#20563D] transition-colors">
            <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Guarda de Prontuários</span>
            <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">20a / Perm.</span>
            <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
              20 anos para prontuários físicos em papel e permanente para prontuários digitais.
            </span>
          </div>
          <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px] hover:border-[#20563D] transition-colors">
            <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Supervisão Técnica</span>
            <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">10% a 20%</span>
            <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
              Indicados entre 1h e 2h de supervisores para cada 10h de prestação do AT (CASP 2024).
            </span>
          </div>
          <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px] hover:border-[#20563D] transition-colors">
            <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Falhas Biométricas</span>
            <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">Até 10 / Mês</span>
            <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
              Justificativas manuais permitidas de controle por profissional a cada ciclo de renovação.
            </span>
          </div>
        </div>
      </div>

      {/* Visual Chapter Explorer (Galeria Ilustrada) */}
      <div id="galeria-capitulos" className="space-y-6 pt-4 scroll-mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#CFD2D6] pb-3">
          <div>
            <h3 className="text-[#212529] font-serif italic font-bold text-2xl flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-[#20563D]" />
              Galeria Ilustrada dos 22 Capítulos
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-1">
              Explore os capítulos e seus conceitos por meio das ilustrações temáticas.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#EAECEE] p-1.5 rounded-full border border-[#CFD2D6]/60">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#20563D] text-white shadow-xs'
                    : 'text-[#212529]/70 hover:text-[#212529] hover:bg-white/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chapter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChapters.map((chap) => (
            <div
              key={chap.id}
              onClick={() => onSelectChapter ? onSelectChapter(chap.id) : onStartGuide()}
              className="group bg-white rounded-3xl overflow-hidden border border-[#CFD2D6] hover:border-[#20563D] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
            >
              {/* Card Image */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                {chap.imageSrc ? (
                  <img
                    src={chap.imageSrc}
                    alt={chap.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#EAECEE] text-[#20563D]">
                    <BookOpen className="h-10 w-10 opacity-30" />
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-[#20563D] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs">
                  Cap. {chap.number}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h4 className="font-serif italic font-bold text-base text-[#212529] group-hover:text-[#20563D] transition-colors line-clamp-2">
                    {chap.title}
                  </h4>
                  {chap.introduction && (
                    <p className="text-xs text-slate-600 line-clamp-2 font-medium leading-relaxed">
                      {chap.introduction}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-[#CFD2D6]/40 flex items-center justify-between text-xs">
                  <span className="text-[#20563D] font-bold group-hover:underline flex items-center gap-1">
                    <span>Acessar Capítulo</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold">
                    Diretrizes 2026
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Directorate and Credits collapsible Section */}
      <div className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs space-y-4">
        <button
          id="btn-toggle-authors"
          type="button"
          onClick={() => setShowAuthors(!showAuthors)}
          className="w-full text-left flex items-start justify-between gap-4 font-bold select-none border-b border-[#CFD2D6]/50 pb-3 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#20563D]" />
            <h3 className="text-[#212529] font-serif italic font-bold text-xl">
              Diretoria Executiva e Equipe Técnica de Elaboração
            </h3>
          </div>
          <div>
            <span className="text-xs text-[#20563D] font-bold hover:underline">
              {showAuthors ? "Ocultar" : "Expandir Diretoria"}
            </span>
          </div>
        </button>

        {showAuthors && (
          <div className="space-y-6 pt-2 animate-slide-down">
            {/* Directorate table */}
            <div className="space-y-3">
              <h4 className="text-[#212529] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Building className="h-4 w-4 text-[#20563D]" />
                Diretoria Executiva (Gestão 2025-2028)
              </h4>
              <div className="overflow-x-auto border border-[#CFD2D6]/60 rounded-2xl">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-[#EAECEE] uppercase tracking-wider text-[9px] font-bold text-[#212529]/80 border-b border-[#CFD2D6]/60">
                    <tr>
                      <th className="py-3 px-4 font-bold">Cargo / Função</th>
                      <th className="py-3 px-4 font-bold">Profissional Responsável</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CFD2D6]/30">
                    {directorateAndCredits.management.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#EFF1F2]/40">
                        <td className="py-3 px-4 font-bold text-[#212529]">{item.role}</td>
                        <td className="py-3 px-4 font-semibold text-[#20563D]">{item.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Auditors list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-[#212529] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Stethoscope className="h-4 w-4 text-[#20563D]" />
                  Equipe Técnica de Auditoria Especializada
                </h4>
                <div className="space-y-2">
                  {directorateAndCredits.authors.map((auth, idx) => (
                    <div id={`auth-credit-${idx}`} key={idx} className="p-3 bg-[#EFF1F2]/80 rounded-2xl border border-[#CFD2D6]/50 flex items-start gap-2.5">
                      <CheckCircle className="h-4 w-4 text-[#20563D] shrink-0 mt-0.5" />
                      <div className="text-xs leading-normal">
                        <strong className="block text-[#212529] font-bold">{auth.name}</strong>
                        <span className="text-[#212529]/75 font-semibold">{auth.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-3">
                  <h4 className="text-[#212529] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#20563D]" />
                    Suporte Administrativo Especializado
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {directorateAndCredits.support.map((sup, idx) => (
                      <span id={`sup-credit-${idx}`} key={idx} className="inline-block bg-[#EFF1F2] text-[#212529]/80 text-xs font-semibold px-3 py-1.5 rounded-xl border border-[#CFD2D6]/50">
                        {sup}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-[#212529] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Building className="h-4 w-4 text-[#20563D]" />
                    Grupos de Apoio Institucional
                  </h4>
                  <ul className="space-y-2">
                    {directorateAndCredits.supportGroups.map((group, idx) => (
                      <li id={`group-credit-${idx}`} key={idx} className="bg-[#EFF1F2] text-[#212529]/80 text-xs font-semibold p-2.5 rounded-xl border border-[#CFD2D6]/50 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#20563D]" />
                        <span>{group}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Directives quick instructions card */}
      <div className="bg-[#EAECEE]/50 p-6 md:p-8 rounded-[32px] border border-[#CFD2D6]">
        <h4 className="text-[#212529] font-serif italic font-bold text-xl flex items-center gap-2 border-b border-[#CFD2D6]/50 pb-2">
          <BookOpen className="h-5 w-5 text-[#20563D]" />
          Como utilizar este Guia Interativo
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 text-xs leading-relaxed text-[#212529]/80 font-medium">
          <div className="space-y-2">
            <span className="block font-bold text-[#20563D] uppercase tracking-wider text-[10px]">1. Navegação</span>
            <p>Use a barra lateral esquerda para transitar instantaneamente entre os 22 Capítulos, o painel de ferramentas e as vias de formulários operacionais.</p>
          </div>
          <div className="space-y-2">
            <span className="block font-bold text-[#20563D] uppercase tracking-wider text-[10px]">2. Motor de busca</span>
            <p>Utilize a barra de pesquisa na lateral para efetuar consultas rápidas de palavras-chave como 'Glosas', 'PediaSuit' ou 'Lei' em todo o texto do manual.</p>
          </div>
          <div className="space-y-2">
            <span className="block font-bold text-[#20563D] uppercase tracking-wider text-[10px]">3. Preenchimento de Fichas</span>
            <p>Acesse o menu de Anexos para simular e preencher o Termo de Compromisso e a Folha de Frequência calculada em tempo real.</p>
          </div>
          <div className="space-y-2">
            <span className="block font-bold text-[#20563D] uppercase tracking-wider text-[10px]">4. Auxiliares Técnicos</span>
            <p>Calcule os patamares recomendados de supervisão do aplicador e verifique se as anotações contêm todos os 6 tópicos do manual.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
