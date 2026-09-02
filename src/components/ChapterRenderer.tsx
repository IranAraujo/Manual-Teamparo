/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Chapter, 
  Subsection 
} from '../types';
import { 
  directorateAndCredits, 
  qualificationTable, 
  riskMatrix, 
  requirementsEvaluated, 
  referencesList,
  anexo1Template,
  allChapters
} from '../data/manualContent';
import { 
  ShieldCheck, 
  Users, 
  UserPlus, 
  Heart, 
  Search, 
  Maximize2, 
  AlertOctagon, 
  ClipboardCheck, 
  FileText, 
  Sparkles,
  BookOpen, 
  Hammer, 
  CheckCircle,
  Stethoscope,
  Building,
  School,
  Wifi,
  Megaphone,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Clock,
  X
} from 'lucide-react';
import QuickTools from './QuickTools';

interface Props {
  chapter: Chapter;
  onSelectChapter: (id: string) => void;
  onSelectTab?: (tab: 'intro' | 'manual' | 'forms' | 'tools' | 'references') => void;
}

export default function ChapterRenderer({ chapter, onSelectChapter, onSelectTab }: Props) {
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const currentIdx = allChapters.findIndex(c => c.id === chapter.id);
  const prevChapter = currentIdx > 0 ? allChapters[currentIdx - 1] : null;
  const nextChapter = currentIdx < allChapters.length - 1 ? allChapters[currentIdx + 1] : null;

  // Approximate reading time calculation based on text volume
  const wordCount = (chapter.introduction || '').split(/\s+/).length + 
    (chapter.subsections || []).reduce((acc, sub) => acc + sub.content.join(' ').split(/\s+/).length, 0);
  const readingTimeMin = Math.max(2, Math.ceil(wordCount / 160));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const container = document.getElementById(`chapter-body-${chapter.id}`);
    if (container) {
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [chapter.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    if (isLightboxOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <div id={`chapter-body-${chapter.id}`} className="space-y-8 animate-fade-in text-left">
      {/* Chapter Front Title Card with Integrated Illustration */}
      <div className="bg-[#E7E9EB] p-6 md:p-8 rounded-[32px] text-natural-text relative overflow-hidden border border-[#CFD2D6] shadow-xs">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#20563D]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Text Content Column */}
          <div className={`${chapter.imageSrc ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block bg-[#20563D] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xs">
                Capítulo {chapter.number}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/70 backdrop-blur-xs text-[#20563D] text-[11px] font-bold px-3 py-1.5 rounded-full border border-[#CFD2D6]/60">
                <Clock className="h-3.5 w-3.5" />
                <span>Leitura ~{readingTimeMin} min</span>
              </span>
              <span className="inline-block bg-white/50 text-slate-700 text-[11px] font-semibold px-3 py-1.5 rounded-full border border-[#CFD2D6]/40">
                Diretrizes 2026
              </span>
            </div>

            <h1 id={`chap-title-${chapter.id}`} className="text-2xl sm:text-3xl md:text-4xl font-serif italic font-bold tracking-tight leading-tight text-natural-text">
              {chapter.title}
            </h1>

            {chapter.introduction && (
              <p className="text-natural-text/85 text-xs sm:text-sm leading-relaxed font-medium">
                {chapter.introduction}
              </p>
            )}
          </div>

          {/* Featured Illustration Column */}
          {chapter.imageSrc && (
            <div className="lg:col-span-5 flex flex-col items-center">
              <div 
                onClick={() => setIsLightboxOpen(true)}
                className="group relative w-full aspect-video sm:aspect-16/10 rounded-2xl overflow-hidden border-2 border-white/80 shadow-md bg-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <img 
                  src={chapter.imageSrc} 
                  alt={chapter.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="eager"
                />
                
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="p-3 bg-white/90 rounded-full text-[#20563D] shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                </div>

                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Ampliar Arte
                </div>
              </div>

              {chapter.imageCaption && (
                <span className="text-[11px] text-slate-600 italic text-center mt-2 px-2 font-medium leading-tight">
                  {chapter.imageCaption}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Full View */}
      {isLightboxOpen && chapter.imageSrc && (
        <div 
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20 animate-slide-in flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="p-4 px-6 bg-[#E7E9EB] flex items-center justify-between border-b border-[#CFD2D6]">
              <div className="flex items-center gap-2">
                <span className="bg-[#20563D] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full">
                  Capítulo {chapter.number}
                </span>
                <span className="text-xs font-bold text-[#212529] truncate max-w-[280px] sm:max-w-md">
                  {chapter.title}
                </span>
              </div>
              <button 
                onClick={() => setIsLightboxOpen(false)}
                className="p-1.5 hover:bg-black/10 rounded-full text-slate-700 transition cursor-pointer"
                title="Fechar (ESC)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="p-2 bg-slate-900 flex items-center justify-center overflow-auto max-h-[70vh]">
              <img 
                src={chapter.imageSrc} 
                alt={chapter.title} 
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />
            </div>

            {/* Modal Caption Footer */}
            {chapter.imageCaption && (
              <div className="p-4 px-6 bg-white text-left border-t border-[#CFD2D6]/40 flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-[#20563D] shrink-0" />
                <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                  {chapter.imageCaption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Specialty Interactive Sections & Diagrams */}
      <div className="grid grid-cols-1 gap-6">
        <IllustrationExplorer type={chapter.illustrationType} />
      </div>

      {/* Subsections loop */}
      <div className="space-y-6">
        {chapter.subsections && chapter.subsections.map((sub) => (
          <div id={`sub-section-card-${sub.id}`} key={sub.id} className="bg-white p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs space-y-5">
            <h3 className="text-xl font-serif italic font-semibold text-natural-text border-b border-[#CFD2D6]/40 pb-3">
              {sub.title}
            </h3>

            <div className="space-y-3.5">
              {sub.content.map((p, idx) => (
                <p id={`par-${sub.id}-${idx}`} key={idx} className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {p}
                </p>
              ))}
            </div>

            {sub.bullets && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-2 pt-2">
                {sub.bullets.map((b, idx) => (
                  <li id={`bullet-${sub.id}-${idx}`} key={idx} className="bg-[#EFF1F2]/80 p-4 rounded-2xl border border-[#CFD2D6]/40 text-natural-text text-xs font-semibold leading-relaxed flex items-start gap-3">
                    <CheckCircle className="h-4.5 w-4.5 text-[#20563D] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sub.callout && (
              <div id={`callout-${sub.id}`} className="bg-[#EAECEE] border border-[#CFD2D6] p-5 rounded-2xl text-natural-text text-xs leading-relaxed mt-5 flex items-start gap-3 font-semibold">
                <AlertOctagon className="h-5 w-5 text-[#20563D] shrink-0 mt-0.5" />
                <p>{sub.callout}</p>
              </div>
            )}

            {sub.table && (
              <div id={`table-container-${sub.id}`} className="overflow-x-auto border border-[#CFD2D6] rounded-2xl shadow-xs mt-5">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-[#EAECEE] uppercase tracking-wider text-[9px] font-bold text-natural-text/80 border-b border-[#CFD2D6]">
                    <tr>
                      {sub.table.headers.map((h, i) => (
                        <th key={i} className="py-2.5 px-4 font-bold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {sub.table.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-[#EFF1F2]/40">
                        {row.map((cell, j) => (
                          <td key={j} className="py-3 px-4 font-semibold text-natural-text/90 leading-relaxed">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {chapter.bullets && (
        <div className="bg-[#EAECEE]/60 p-8 rounded-[32px] border border-[#CFD2D6] text-left space-y-4">
          <h4 className="text-natural-text font-serif italic text-lg font-bold flex items-center gap-2 pb-2 border-b border-[#CFD2D6]/50">
            <ClipboardCheck className="h-5 w-5 text-[#20563D]" />
            Aspectos de Impacto e Metas Assistenciais
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {chapter.bullets.map((b, idx) => (
              <li id={`chap-b-${idx}`} key={idx} className="bg-white p-4 rounded-2xl border border-[#CFD2D6]/60 text-natural-text text-xs font-semibold leading-relaxed flex items-start gap-3 shadow-xs">
                <CheckCircle className="h-4 w-4 text-[#20563D] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Dynamic Chapter Navigation Footer */}
      <div className="pt-8 border-t border-[#CFD2D6]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevChapter ? (
          <button
            id={`btn-prev-chap-${chapter.id}`}
            type="button"
            onClick={() => onSelectChapter(prevChapter.id)}
            className="w-full sm:w-auto py-3 px-6 bg-white hover:bg-slate-50 text-[#20563D] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#CFD2D6] hover:border-[#20563D]/30 transition shadow-xs flex items-center justify-center gap-3 cursor-pointer select-none"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
            <div className="text-left leading-tight">
              <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-0.5">Capítulo Anterior</span>
              <span className="block text-[11px] font-sans truncate max-w-[180px]">Cap. {prevChapter.number}: {prevChapter.title}</span>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block w-1 shrink-0" />
        )}

        {nextChapter ? (
          <button
            id={`btn-next-chap-${chapter.id}`}
            type="button"
            onClick={() => onSelectChapter(nextChapter.id)}
            className="w-full sm:w-auto py-3 px-6 bg-[#20563D] hover:bg-[#143D2A] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-sm hover:shadow-md flex items-center justify-center gap-3 cursor-pointer select-none"
          >
            <div className="text-right leading-tight">
              <span className="block text-[8px] text-white/70 font-bold uppercase tracking-widest leading-none mb-0.5">Próximo Capítulo</span>
              <span className="block text-[11px] font-sans truncate max-w-[180px]">Cap. {nextChapter.number}: {nextChapter.title}</span>
            </div>
            <ChevronRight className="h-4.5 w-4.5 animate-pulse" />
          </button>
        ) : (
          onSelectTab && (
            <button
              id={`btn-next-forms-${chapter.id}`}
              type="button"
              onClick={() => onSelectTab('forms')}
              className="w-full sm:w-auto py-3 px-6 bg-[#00965C] hover:bg-[#007A4B] text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md rounded-xl transition flex items-center justify-center gap-3 cursor-pointer select-none animate-bounce"
            >
              <div className="text-right leading-tight">
                <span className="block text-[8px] text-white/80 font-bold uppercase tracking-widest leading-none mb-0.5">Fim do Manual</span>
                <span className="block text-[11px] font-sans">Anexos &amp; Formulários</span>
              </div>
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          )
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Specialty Interactive Illustrations & Content Modules
// ----------------------------------------------------
interface IllustrationProps {
  type: string;
}

function IllustrationExplorer({ type }: IllustrationProps) {
  switch (type) {
    case 'manual':
      return (
        <div id="illus-manual" className="bg-white p-6 rounded-2xl border border-[#CFD2D6] shadow-sm text-left flex flex-col md:flex-row items-center gap-6">
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="w-40 h-52 bg-emerald-800 rounded-xl relative shadow-lg p-4 flex flex-col justify-between text-white border-2 border-emerald-600 animate-pulse">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-300">Unimed Natal</span>
                <span className="block font-bold text-xs uppercase leading-tight tracking-wide">Manual de Diretrizes</span>
              </div>
              <div className="bg-emerald-600 rounded-lg p-2.5 text-[9px] font-mono leading-normal border border-emerald-500/20">
                Qualidade Assistencial & Conformidade Técnica
              </div>
              <span className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-wide">TEAmparo 2026</span>
            </div>
          </div>
          <div className="flex-1 space-y-2.5">
            <h4 className="text-emerald-950 font-extrabold text-base flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-800" />
              Diretoria Executiva e Conselho de Elaboração
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1">
              <div>
                <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Diretoria Unimed</span>
                <span className="text-xs font-bold text-slate-800">{directorateAndCredits.management[0].name} (Presidente)</span>
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Assessoria Médica</span>
                <span className="text-xs font-bold text-slate-800">{directorateAndCredits.management[5].name}</span>
              </div>
            </div>
            <p className="text-slate-650 text-xs leading-relaxed">
              Manual compilado de forma integrada pela equipe técnica de auditoria especializada e assessoria de terapias para neurodivergentes, visando acolhimento com total conformidade.
            </p>
          </div>
        </div>
      );

    case 'teamparo':
      return <TeamparoDiagram />;

    case 'auditor':
      return <AuditorExplorer />;

    case 'admin':
      return (
        <div id="illus-admin" className="bg-white p-6 rounded-2xl border border-[#CFD2D6] shadow-sm text-left grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 space-y-2">
            <h4 className="text-emerald-950 font-bold text-xs uppercase tracking-wider">Controle Biométrico</h4>
            <p className="text-slate-700 text-xs leading-relaxed">
              Obrigatório check-in e check-out biométrico facial eletrônico. Falhas sistêmicas admitem justificativa no sistema até teto de 10 por profissional/mês.
            </p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-[#CFD2D6]/20 space-y-2">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider">Monitoramento Câmeras</h4>
            <p className="text-slate-700 text-xs leading-relaxed">
              Em conformidade com a Lei Estadual nº 12.275/2025. Vistorias obrigatórias por câmeras de vídeo sem captação de áudio, preservando privacidade dos pacientes (LGPD).
            </p>
          </div>
          <div className="bg-red-50 border border-red-100 p-4 rounded-xl space-y-2.5">
            <div className="flex items-center gap-2 text-red-800 font-bold text-xs uppercase tracking-wider">
              <AlertOctagon className="h-4.5 w-4.5 text-red-650 shrink-0" />
              <span>Proibição de Lápis Grafite</span>
            </div>
            <p className="text-red-950 text-xs leading-relaxed">
              <strong>SEÇÃO 4.11:</strong> Fica estritamente vedada a anotação a grafite em folhas de presença, prontuários ou evoluções assistenciais sob pena de glosa documental imediata.
            </p>
          </div>
        </div>
      );

    case 'technical':
      return (
        <div id="illus-technical" className="bg-white p-6 rounded-2xl border border-[#CFD2D6] shadow-sm text-left grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="text-emerald-950 font-black text-sm uppercase tracking-wide flex items-center gap-1.5">
              <Stethoscope className="h-4 w-4 text-emerald-800" />
              Verificação Técnico-Sanitária de Ambientes
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-800">
                <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full mt-1.5 shrink-0" />
                <p><strong>Conforto Acústico:</strong> Vedações e portas antivazamento em consultórios vizinhos.</p>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-800">
                <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full mt-1.5 shrink-0" />
                <p><strong>Integração Sensorial:</strong> Dimensão mínima de 20m² a 30m² e pé-direito livre de 2,80m para suspensões.</p>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-800">
                <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full mt-1.5 shrink-0" />
                <p><strong>Gaiola PediaSuit:</strong> Fixações na laje do teto. É proibido uso de correntes de metal expostas.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-center gap-1">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Regulamento ANVISA</span>
            <span className="text-sm font-black text-emerald-950 font-sans tracking-wide">RDC nº 50/2002 e RDC nº 63/2011</span>
            <p className="text-slate-600 text-xs leading-relaxed mt-2.5">
              Instalações sanitárias vistorias in loco devem constar com fraldários equipados de emergência e chuveiros técnicos de apoio adaptados infantis.
            </p>
          </div>
        </div>
      );

    case 'qualification':
      return <QualificationExplorer />;

    case 'nonconformity':
      return (
        <div id="illus-nonconformity" className="bg-white p-6 rounded-2xl border border-[#CFD2D6] shadow-sm text-left space-y-4">
          <h4 className="text-emerald-950 font-extrabold text-sm uppercase tracking-wide flex items-center gap-2">
            <AlertOctagon className="h-5 w-5 text-red-600" />
            Vulnerabilidades mais frequentes (Focos de Auditoria Clínicos)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="font-extrabold text-[#20563D] text-xs block">Vício 1: Cópia de Prontuários</span>
              <p className="text-slate-650 text-xs leading-relaxed">
                Evoluções com textos repetidos, copiados e colados integralmente mudando apenas a data acarretam em glosa total das sessões do mês.
              </p>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="font-extrabold text-[#20563D] text-xs block">Vício 2: checkout Fora do Local</span>
              <p className="text-slate-650 text-xs leading-relaxed">
                Captura biométrica realizada fora do recinto clínico ou ausência do check-out eletrônico na finalização do bloco.
              </p>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="font-extrabold text-[#20563D] text-xs block">Vício 3: Falta de Treino Parental</span>
              <p className="text-slate-650 text-xs leading-relaxed">
                Clínicas sem registro individual detalhado de treinamento ou orientação aos cuidadores em prontuário perdem pontuação.
              </p>
            </div>
          </div>
        </div>
      );

    case 'glosa':
      return (
        <div id="illus-glosa-search-wrapper" className="space-y-4">
          <QuickTools />
        </div>
      );

    case 'risks':
    case 'risk':
      return <RiskMatrixExplorer />;

    case 'prior-auth':
      return <PriorAuthJourney />;

    case 'checklist':
      return <ANVISAChecklistExplorer />;

    case 'references':
      return <ReferencesExplorer />;

    // --- Newly Handled Interactive Chapter Illustrations for Humanization ---
    case 'not-credentialed':
      return <NotCredentialedForbidden />;

    case 'parental':
      return <ParentalExplorer />;

    case 'family':
      return <FamilyCoTherapist />;

    case 'school':
      return <SchoolVisitation />;

    case 'crisis':
      return <CrisisManagement />;

    case 'discharge':
      return <DischargeRoadmap />;

    case 'coverage':
      return <CoverageGuide />;

    case 'reception':
      return <ReceptionQuality />;

    case 'biometrics':
      return <BiometricsFailsafe />;

    default:
      return null;
  }
}

// ----------------------------------------------------
// SUB-DIAGRAMS: TEAMPARO CARE LOOP
// ----------------------------------------------------
function TeamparoDiagram() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = [
    { id: 'paciente', label: 'Beneficiário (Paciente)', desc: 'Foco absoluto do cuidado. Desenvolve autonomia funcional, habilidades de integração e socialização.', color: 'from-[#143D2A] to-[#212529]' },
    { id: 'familia', label: 'Família (Co-terapeuta)', desc: 'Cuidadores ativos encarregados de generalizar as táticas no lar. Recebem Treino Parental e assinam termos.', color: 'from-[#20563D] to-[#143D2A]' },
    { id: 'equipe', label: 'Corpo Técnico Multidisciplinar', desc: 'Supervisor ABA, Coordenador e ATs. Elaboram PTI individualizado e diário sob regulação clínica.', color: 'from-[#49705E] to-[#20563D]' },
    { id: 'auditoria', label: 'Auditoria Especializada', desc: 'Aplica checklists qualitativos in loco no espaço clínico, avalia relatórios e orienta fluxos do programa.', color: 'from-[#20563D] to-[#212529]' }
  ];

  return (
    <div id="teamparo-care-diagram" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-5">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
          <Users className="h-5 w-5 text-[#20563D]" />
          Diagrama de Interação e Eixos de Cuidado (TEAmparo)
        </h4>
        <p className="text-slate-600 text-xs mt-1">Toque nos eixos para ver os papéis e correlações da rede interdisciplinar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1">
        {nodes.map((node) => (
          <div
            id={`node-${node.id}`}
            key={node.id}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
            onClick={() => setHoveredNode(hoveredNode === node.id ? null : node.id)}
            className={`cursor-pointer p-4 rounded-xl border text-white bg-gradient-to-br transition-all flex flex-col justify-between h-32 select-none ${
              hoveredNode === node.id 
                ? `${node.color} scale-105 shadow-md border-transparent` 
                : 'from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 border-gray-100'
            }`}
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">Unidade Integrada</span>
            <span className="font-extrabold text-xs mt-2">{node.label}</span>
            <span className="text-[9px] text-gray-300 italic text-right mt-1">Saber mais...</span>
          </div>
        ))}
      </div>

      {hoveredNode && (
        <div className="bg-[#EAECEE] border border-[#CFD2D6] p-4 rounded-2xl animate-fade-in text-left">
          <h5 className="font-bold text-xs text-[#212529] uppercase tracking-wide">
            {nodes.find(n => n.id === hoveredNode)?.label}
          </h5>
          <p className="text-[#212529]/85 text-xs leading-relaxed mt-1">
            {nodes.find(n => n.id === hoveredNode)?.desc}
          </p>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// SUB-DIAGRAMS: AUDITOR MODALITIES
// ----------------------------------------------------
function AuditorExplorer() {
  const [activeMod, setActiveMod] = useState<number>(0);

  const modalities = [
    { title: "Prévia (Preventiva)", when: "Antes de emitir autorizações", purpose: "Analisa laudos de solicitações, CID-10 codificado, conformidades da ANS e elegibilidade antes do faturamento iniciar." },
    { title: "Concorrente", when: "Durante a vigência do tratamento", purpose: "Visitas presencias in loco nas clínicas. Analisa instalações físicas, prontuários ativos, se o beneficiário está cooperativo e ouve familiares." },
    { title: "De Qualidade", when: "Transversal em todas as etapas", purpose: "Aplica checklists de desfechos baseados nos marcos, valida conformidade das terapias e atesta boas práticas." },
    { title: "Retrospectiva", when: "Após finalização do faturamento", purpose: "Analisa a regularidade das contas médicas faturadas eletronicamente, conferindo carimbos, folhas de frequência em papel e prontuários." }
  ];

  return (
    <div id="auditor-modalities-explorer" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
          <ClipboardCheck className="h-5 w-5 text-[#20563D]" />
          Modalidades de Auditoria em Terapias Especiais (Seção 3.3)
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {modalities.map((mod, idx) => (
          <button
            id={`mod-btn-${idx}`}
            key={idx}
            onClick={() => setActiveMod(idx)}
            className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
              activeMod === idx
                ? 'bg-[#20563D] text-white border-transparent shadow-xs'
                : 'bg-white text-slate-700 border-gray-200 hover:bg-slate-50'
            }`}
          >
            {mod.title}
          </button>
        ))}
      </div>

      <div className="bg-[#EFF1F2]/80 p-5 rounded-2xl border border-[#CFD2D6]/60">
        <span className="text-[10px] text-[#20563D] font-bold uppercase tracking-wider">Execução Assistencial</span>
        <h5 className="font-bold text-sm text-[#212529] mt-1">{modalities[activeMod].title}</h5>
        <div className="flex items-center gap-2 text-[11px] text-[#20563D] font-semibold mt-1">
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Fase: {modalities[activeMod].when}</span>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed mt-2.5 border-t border-[#CFD2D6]/30 pt-2.5">
          {modalities[activeMod].purpose}
        </p>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// SPECIALTY DATA EXPLORER: SEÇÃO 12.1
// ----------------------------------------------------
function QualificationExplorer() {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filtered = qualificationTable.filter(item => 
    item.area.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.requirements.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="qualification-data-explorer" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CFD2D6]/40 pb-3">
        <div>
          <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
            <ClipboardCheck className="h-5 w-5 text-[#20563D]" />
            Grade de Especialistas e Critérios Mínimos (Seção 12.1)
          </h4>
          <p className="text-slate-650 text-xs mt-1">Pesquise por especialidade para verificar a documentação obrigatória</p>
        </div>

        {/* Local Table Search */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
          <input
            id="qual-filter-input"
            type="text"
            placeholder="Filtrar especialidades (ex: TO, ABA)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#EFF1F2]/60 border border-[#CFD2D6] rounded-xl py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#20563D] text-slate-900"
          />
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto border border-[#CFD2D6] rounded-2xl">
        <table className="w-full text-xs text-left border-collapse">
          <thead className="bg-[#EAECEE] uppercase tracking-wider text-[10px] font-bold text-[#212529]/85 border-b border-[#CFD2D6] sticky top-0 z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-4 font-bold w-1/3">Especialidade / Abordagem</th>
              <th className="py-2.5 px-4 font-bold">Critérios Mínimos e Documentos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#CFD2D6]/30">
            {filtered.length > 0 ? (
              filtered.map((item, idx) => (
                <tr id={`row-qual-${idx}`} key={idx} className="hover:bg-[#EFF1F2]/30">
                  <td className="py-3 px-4 font-bold text-[#212529]">{item.area}</td>
                  <td className="py-3 px-4 text-slate-800 leading-relaxed font-semibold">{item.requirements}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="py-8 text-center text-gray-500 font-semibold text-xs">
                  Nenhum registro encontrado para "{searchTerm}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// RISK MATRIX EXPLORER: SEÇÃO 21
// ----------------------------------------------------
function RiskMatrixExplorer() {
  const [hoveredRisk, setHoveredRisk] = useState<number | null>(null);

  return (
    <div id="risk-matrix-table-card" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
          <AlertOctagon className="h-5 w-5 text-[#20563D]" />
          Matriz de Riscos Operacionais e Contingências (Capítulo 21)
        </h4>
        <p className="text-slate-600 text-xs mt-1">Toque nos registros para analisar as diretrizes e mitigação exigida</p>
      </div>

      <div className="space-y-3.5">
        {riskMatrix.map((item, idx) => (
          <div
            id={`risk-item-card-${idx}`}
            key={idx}
            onClick={() => setHoveredRisk(hoveredRisk === idx ? null : idx)}
            className={`p-4 rounded-xl border text-left cursor-pointer transition-all space-y-2 select-none ${
              hoveredRisk === idx
                ? 'bg-rose-50/70 border-rose-250 shadow-sm animate-fade-in'
                : 'bg-white border-gray-150 hover:bg-slate-50/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-sm text-rose-950">{item.risk}</span>
              {hoveredRisk === idx ? (
                <ChevronDown className="h-4 w-4 text-rose-800" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-550" />
              )}
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-semibold">
              <strong>Impacto Assistencial:</strong> {item.impact}
            </p>
            {hoveredRisk === idx && (
              <div className="mt-2.5 pt-2.5 border-t border-rose-200/50 text-xs text-rose-950 leading-relaxed bg-white/75 p-3 rounded-xl">
                <span className="block font-bold text-[#20563D] uppercase tracking-wider text-[9px] mb-1">Estratégia de Mitigação Exigida:</span>
                {item.mitigation}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// QUALIFICATION VISIT CRITERIA (ACCORDION): SEÇÃO 22
// ----------------------------------------------------
function ANVISAChecklistExplorer() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = requirementsEvaluated.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.importance.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="anvisa-checklist-panel" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CFD2D6]/40 pb-3">
        <div>
          <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
            <ClipboardCheck className="h-5 w-5 text-[#20563D]" />
            Checklist de Vistoria Técnico-Assistencial (Capítulo 22)
          </h4>
          <p className="text-slate-600 text-xs mt-1">Itens vistorias in loco pelas equipes reguladoras da Unimed Natal</p>
        </div>

        {/* Checklist Filter */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
          <input
            id="checklist-filter"
            type="text"
            placeholder="Pesquisar requisitos (ex: LGPD, Wi-Fi)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#EFF1F2]/60 border border-[#CFD2D6] rounded-xl py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#20563D] text-slate-900"
          />
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {filtered.length > 0 ? (
          filtered.map((item, idx) => (
            <div
              id={`qualif-req-card-${idx}`}
              key={idx}
              className={`border border-[#CFD2D6]/60 rounded-2xl overflow-hidden shadow-xs transition-all ${
                openIdx === idx ? 'bg-[#EFF1F2]/80 ring-1 ring-[#CFD2D6]/80' : 'bg-white hover:bg-slate-50/20'
              }`}
            >
              {/* Header */}
              <button
                id={`accordion-hdr-${idx}`}
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-4 text-left flex items-start justify-between gap-4 select-none font-bold cursor-pointer"
              >
                <span className="text-xs text-slate-900 leading-snug">{item.title}</span>
                {openIdx === idx ? (
                  <ChevronDown className="h-4.5 w-4.5 text-[#20563D] shrink-0 mt-0.5" />
                ) : (
                  <ChevronRight className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                )}
              </button>

              {/* Collapsed Body */}
              {openIdx === idx && (
                <div id={`accordion-body-${idx}`} className="p-4 border-t border-[#CFD2D6]/40 bg-white space-y-3.5 animate-slide-down">
                  <div className="bg-[#EAECEE] p-3 rounded-xl border border-[#CFD2D6]/60 text-[11px] leading-relaxed text-[#212529]">
                    <strong className="block text-[#212529] uppercase tracking-wider text-[9px] mb-0.5">Importância para a Assistência:</strong>
                    {item.importance}
                  </div>

                  <div className="space-y-2">
                    <strong className="block text-gray-500 uppercase tracking-wider text-[9px]">Exemplos Práticos de Evidência Exigidos pelas equipes:</strong>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {item.evidence.map((ev, eIdx) => (
                        <div key={eIdx} className="bg-[#EFF1F2]/80 p-2.5 rounded-xl border border-[#CFD2D6]/40 flex items-start gap-2 text-xs">
                          <CheckCircle className="h-3.5 w-3.5 text-[#20563D] mt-1 shrink-0 px-0.5" />
                          <span className="text-slate-700 leading-relaxed font-semibold">{ev}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-gray-500 font-semibold text-xs">
            Nenhum requisito de qualificação encontrado para "{searchTerm}".
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// REFERENCES EXPLORER
// ----------------------------------------------------
function ReferencesExplorer() {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filtered = referencesList.filter(ref => 
    ref.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="references-container" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CFD2D6]/40 pb-3">
        <div>
          <h4 className="text-[#212529] font-serif italic text-lg font-bold flex items-center gap-1.5">
            <BookOpen className="h-5 w-5 text-[#20563D]" />
            REFERÊNCIAS BIBLIOGRÁFICAS (Seção Referências)
          </h4>
          <p className="text-slate-650 text-xs mt-1">Fontes científicas, resoluções da ANS, ANVISA e atos legislativos federais de base</p>
        </div>

        {/* References Search */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
          <input
            id="ref-search"
            type="text"
            placeholder="Pesquisar referências (ex: ANS, Brasil)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#EFF1F2]/60 border border-[#CFD2D6] rounded-xl py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#20563D] text-slate-900"
          />
        </div>
      </div>

      <div className="max-h-[380px] overflow-y-auto space-y-2.5 pr-1 divide-y divide-[#CFD2D6]/35">
        {filtered.length > 0 ? (
          filtered.map((ref, idx) => (
            <div id={`ref-item-${idx}`} key={idx} className="text-xs text-slate-700 leading-relaxed font-sans font-semibold py-2.5 hover:bg-[#EFF1F2]/30 px-2 rounded-xl transition-all">
              {ref}
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-gray-500 font-semibold text-xs">
            Nenhuma referência bibliográfica encontrada para "{searchTerm}".
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// HUMANIZED ILLUSTRATION COMPONENTS
// ----------------------------------------------------

/**
 * 1. ParentalExplorer: Treino Parental e Interações de Guia
 */
function ParentalExplorer() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const steps = [
    {
      title: "1. Acolhimento & Alinhamento",
      desc: "Primeiro encontro estruturado com os pais para alinhar os objetivos terapêuticos individuais (PTI). O foco é estabelecer a escuta ativa e acolher as necessidades do ambiente familiar.",
      tip: "Utiliza ferramentas como anamnese adaptada e questionários qualitativos de resiliência familiar."
    },
    {
      title: "2. Prática & Generalização",
      desc: "O terapeuta orienta a família sobre como aplicar as táticas de reforço positivo de forma sutil no dia a dia — em refeições, passeios ou na hora do descanso.",
      tip: "Treino em consultório e simulações com feedbacks empáticos transformam o ambiente doméstico em expansão terapêutica."
    },
    {
      title: "3. Avaliação de Resultados",
      desc: "Fechamento de ciclos trimestrais para medir a evolução do paciente no lar, realizando os ajustes finos sob supervisão do coordenador multidisciplinar.",
      tip: "Garante que o Treino Parental registrado ampare a qualidade do desenvolvimento do beneficiário."
    }
  ];

  return (
    <div id="illus-parental-guide" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-5">
      <div className="flex items-center gap-3 border-b border-[#CFD2D6]/40 pb-3">
        <div className="p-2 bg-emerald-50 rounded-xl">
          <UserCheck className="h-5.5 w-5.5 text-[#20563D]" />
        </div>
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold">
            Guia de Co-terapia: Jornada do Treino Parental
          </h4>
          <p className="text-slate-650 text-xs">Explore os 3 eixos de desenvolvimento e engajamento familiar no programa</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {steps.map((st, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                activeTab === idx
                  ? 'bg-[#EFF1F2]/85 border-[#20563D] shadow-xs'
                  : 'bg-white border-[#CFD2D6]/50 hover:bg-slate-50'
              }`}
            >
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#20563D] block font-extrabold mb-1">Passo {idx + 1}</span>
              <span className="font-bold text-xs text-slate-800 block">{st.title}</span>
            </button>
          ))}
        </div>

        <div className="bg-[#EFF1F2]/60 p-5 rounded-2xl border border-[#CFD2D6]/45 space-y-4">
          <h5 className="font-bold text-xs text-slate-800 uppercase tracking-wide flex items-center gap-1.5 border-b border-[#CFD2D6]/20 pb-1.5">
            <Sparkles className="h-4 w-4 text-[#20563D]" />
            Abordagem Prática Recomenda
          </h5>
          <p className="text-xs text-slate-650 leading-relaxed font-semibold">
            {steps[activeTab].desc}
          </p>
          <div className="bg-white/80 p-3 rounded-xl border border-[#CFD2D6]/30 text-[11px] text-slate-600 flex items-start gap-1.5">
            <span className="text-[#20563D] font-extrabold">Dica Especial:</span>
            <span>{steps[activeTab].tip}</span>
          </div>
        </div>
      </div>

      <div className="border border-emerald-100 bg-emerald-50/40 p-4 rounded-2xl flex items-start gap-3">
        <Heart className="h-5 w-5 text-[#20563D] shrink-0 mt-0.5 fill-[#20563D]/10" />
        <p className="text-[11px] text-[#20563D] italic leading-relaxed font-semibold">
          "O carinho e a paciência formam as bases da conexão. O envolvimento da família dobra o sucesso clínico, potencializando cada comemoração em casa."
        </p>
      </div>
    </div>
  );
}

/**
 * 2. FamilyCoTherapist: Co-partilha da Família nas Terapias
 */
function FamilyCoTherapist() {
  const [markedTasks, setMarkedTasks] = useState<boolean[]>([true, false, false]);

  const toggleTask = (idx: number) => {
    const updated = [...markedTasks];
    updated[idx] = !updated[idx];
    setMarkedTasks(updated);
  };

  const familyTasks = [
    { text: "Assinar o Termo de Compromisso e Coparticipação no início do ciclo terapêutico (renovado trimestralmente).", detail: "Obrigatório para conformidade de auditoria na Seção 6.2." },
    { text: "Preencher relatos qualitativos no Diário de Bordo Familiar sobre as táticas praticadas no lar.", detail: "Documentação comprova a integração do Treino Parental no lar." },
    { text: "Participar ativamente de no mínimo 1 encontro clínico mensal com os supervisores de terapia.", detail: "Alinhamentos com o Supervisor ABA solidificam feedbacks qualitativos." }
  ];

  return (
    <div id="illus-family-cotherapist" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-base font-bold flex items-center gap-1.5">
          <Heart className="h-5 w-5 text-[#20563D]" />
          Eixo de Coparticipação Familiar (Seção 6.1)
        </h4>
        <p className="text-slate-600 text-xs mt-1">Conheça o checklist qualitativo de deveres das famílias parceiras no programa</p>
      </div>

      <div className="space-y-2.5">
        {familyTasks.map((task, idx) => (
          <div
            key={idx}
            onClick={() => toggleTask(idx)}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
              markedTasks[idx]
                ? 'bg-[#EFF1F2]/60 border-[#20563D]/50'
                : 'bg-white border-gray-150 hover:bg-slate-50/40'
            }`}
          >
            <input
              type="checkbox"
              checked={markedTasks[idx]}
              readOnly
              className="mt-1 h-4 w-4 rounded accent-[#20563D] cursor-pointer"
            />
            <div>
              <p className="text-xs text-slate-800 font-bold leading-relaxed">{task.text}</p>
              <span className="block text-[10px] text-slate-500 font-semibold mt-0.5">{task.detail}</span>
            </div>
          </div>
        ))}
      </div>

      {markedTasks.every(Boolean) && (
        <div className="bg-[#EAECEE] text-[#20563D] border border-[#CFD2D6] p-3.5 rounded-xl text-center text-xs font-bold animate-fade-in col-span-2">
          🎉 Excelente! Todas as diretrizes éticas familiares estão alinhadas e asseguradas!
        </div>
      )}
    </div>
  );
}

/**
 * 3. SchoolVisitation: Suporte e Articulação Escolar
 */
function SchoolVisitation() {
  return (
    <div id="illus-school-visitation" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3 flex items-center gap-2">
        <div className="p-1.5 bg-emerald-50 rounded-lg">
          <School className="h-5 w-5 text-[#20563D]" />
        </div>
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold">
            Interlocução Clínico-Pedagógica e Escola
          </h4>
          <p className="text-slate-600 text-xs">Visitas técnicas e a construção de pontes pedagógicas inclusivas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-[#CFD2D6]/40 rounded-2xl p-4 bg-[#EFF1F2]/40 space-y-2.5">
          <h5 className="text-[#212529] font-serif italic font-bold text-xs uppercase tracking-wide border-b border-[#CFD2D6]/35 pb-1">
            Adaptação de Espaço Físico
          </h5>
          <ul className="space-y-1.5">
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Acomodação em carteira na zona mediana da sala de aula para mitigar ecos do fundo.</span>
            </li>
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Sinalização visual rotineira de tarefas para previsibilidade das transições escolares.</span>
            </li>
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Criação de pequeno refúgio sensorial silencioso para pausas regulatórias opcionais.</span>
            </li>
          </ul>
        </div>

        <div className="border border-[#CFD2D6]/40 rounded-2xl p-4 bg-[#EFF1F2]/40 space-y-2.5">
          <h5 className="text-[#212529] font-serif italic font-bold text-xs uppercase tracking-wide border-b border-[#CFD2D6]/35 pb-1">
            Recomendações ao Supervisor ABA
          </h5>
          <ul className="space-y-1.5">
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Realizar no mínimo duas visitas escolares assistidas por ano letivo vigentes (Seção 7.2).</span>
            </li>
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Emitir o Relatório de Articulação Escolar formal assinado pelo supervisor e direção pedagógica.</span>
            </li>
            <li className="text-[11px] text-slate-650 flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Orientar os professores assistentes sobre feedbacks positivos imediatos no ambiente escolar.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. CrisisManagement: Regulação em Espaços Sensoriais
 */
function CrisisManagement() {
  const [lights, setLights] = useState<number>(50);
  const [sound, setSound] = useState<boolean>(true);

  return (
    <div id="illus-crisis-management" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-base font-bold flex items-center gap-1.5">
          <AlertOctagon className="h-5 w-5 text-[#20563D]" />
          Planejamento de Regulação em Crise Comportamental (Seção 8.2)
        </h4>
        <p className="text-slate-600 text-xs mt-1">Interaja com os controles abaixo para simular as boas práticas de dessensibilização e acolhimento</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-[#EFF1F2]/60 p-4 rounded-2xl border border-[#CFD2D6]/45 space-y-4">
          <h5 className="font-bold text-xs text-slate-800 uppercase tracking-wide">Sala de Descompressão Interativa</h5>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Nível de Iluminação</span>
              <span>{lights}% ({lights > 60 ? 'Forte' : lights < 30 ? 'Perfeita (Suave)' : 'Modesta'})</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={lights}
              onChange={(e) => setLights(Number(e.target.value))}
              className="w-full h-1.5 bg-[#CFD2D6] rounded-lg cursor-pointer accent-[#20563D]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Estímulo Sonoro Audível</span>
              <span>{sound ? 'Sinfonia Suave Clássica' : 'Silêncio Absoluto'}</span>
            </div>
            <button
              onClick={() => setSound(!sound)}
              className="py-1.5 px-3 bg-white border border-[#CFD2D6] text-xs font-bold rounded-lg text-[#20563D] cursor-pointer hover:bg-slate-50 transition-all shadow-xs"
            >
              Alternar para {sound ? 'Silêncio Absoluto' : 'Sinfonia Suave'}
            </button>
          </div>
        </div>

        <div className="border border-[#CFD2D6]/45 rounded-2xl p-4 space-y-3 bg-white">
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#20563D] font-extrabold block">Boas Práticas de Dessensibilização</span>
          <p className="text-xs text-slate-750 leading-relaxed font-semibold">
            {lights < 40 
              ? "✅ A penumbra regulada acalma o sistema visual da criança neurodivergente sob crise sensorial."
              : "⚠️ Reduza o brilho dos focos (Abaixo de 40%) para garantir melhor estabilização do tônus visual."
            }
          </p>
          <p className="text-xs text-slate-755 leading-relaxed font-semibold">
            {sound 
              ? "⚠️ Em crises agudas com hipersensibilidade auditiva, silêncio absoluto ou fones abafadores são imperativos."
              : "✅ Perfeito. O silêncio total fornece um anteparo acústico contra dispersão ou irritabilidade adicional."
            }
          </p>
          <div className="text-[10px] text-red-700 font-bold bg-red-50 p-2.5 border border-red-150 rounded-xl leading-relaxed mt-1">
            <strong>PROIBIDO:</strong> Técnicas corporais rústicas, isolamento em gavetas trancadas ou constrangimentos públicos.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. DischargeRoadmap: Direção e Transição de Alta Planejada
 */
function DischargeRoadmap() {
  const [stepNum, setStepNum] = useState<number>(0);

  const stepsOfPlan = [
    {
      title: "Consolidação de Marcos",
      desc: "Avaliação sistemática via protocolo validado (VBMAPP, AFLS). Comprovação objetiva de conquistas funcionais e redução sustentada de desvios comportamentais agudos.",
      milestone: "Sessões semanais focadas em transições e habilidades do dia a dia."
    },
    {
      title: "Desmame e Redução Gradual",
      desc: "Retirada gradual de apoios diretos na clínica. Introdução gradativa a ambientes escolares e sociais estruturados, incentivando a tentativa de tomada de decisão independente.",
      milestone: "Parceria com acompanhantes terapêuticos escolares."
    },
    {
      title: "Graduação Qualitativa",
      desc: "Conclusão formal do ciclo TEAmparo. Celebração mútua, entrega do dossiê final de autonomia do beneficiário e orientações de apoio contínuo familiar à distância.",
      milestone: "Consultas de retorno semestral para supervisão e acolhimento preventivo."
    }
  ];

  return (
    <div id="illus-discharge-roadmap" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-5">
      <div className="border-b border-[#CFD2D6]/40 pb-3 flex items-center justify-between gap-2">
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold flex items-center gap-1.5">
            <Sparkles className="h-5 w-5 text-[#20563D]" />
            Linha de Transição Assistencial e Alta Planejada (Seção 9.1)
          </h4>
          <p className="text-slate-655 text-xs mt-1">Conheça os degraus graduais que amparam o desfecho terapêutico de excelência</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {stepsOfPlan.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setStepNum(idx)}
              className={`py-1.5 px-3.5 text-xs font-bold rounded-full transition-all cursor-pointer border whitespace-nowrap ${
                stepNum === idx
                  ? 'bg-[#20563D] text-white border-transparent shadow-xs'
                  : 'bg-white text-slate-800 border-gray-200 hover:bg-slate-50'
              }`}
            >
              Passo {idx + 1}: {s.title}
            </button>
          ))}
        </div>

        <div className="bg-[#EFF1F2]/80 p-5 rounded-2xl border border-[#CFD2D6]/45 space-y-2">
          <h5 className="font-bold text-xs text-[#20563D] uppercase tracking-wider">Como funciona: {stepsOfPlan[stepNum].title}</h5>
          <p className="text-xs text-slate-655 leading-relaxed font-semibold">
            {stepsOfPlan[stepNum].desc}
          </p>
          <div className="border-t border-[#CFD2D6]/35 pt-2 text-[11px] text-slate-600">
            <strong>Marcos da Etapa:</strong> {stepsOfPlan[stepNum].milestone}
          </div>
        </div>
      </div>

      <div className="text-[11px] bg-emerald-50 text-emerald-800 p-3.5 border border-emerald-100 rounded-xl leading-relaxed italic font-semibold">
        💡 <strong>Seção 9.3:</strong> A alta assistencial nunca é repentina; ela é fruto de planejamento estruturado de comum acordo entre a coordenação clínica, auditores da Unimed e a cooperação familiar.
      </div>
    </div>
  );
}

/**
 * 6. CoverageGuide: Coparticipação e Coberturas Obrigatórias (Seção 12.5)
 */
function CoverageGuide() {
  const specList = [
    { title: "Supervisor ABA / Terapia de Comportamento", sessions: "2h a 4h por semana", detail: "Comprovação de PTI e Treinamento Parental trimestral em folha" },
    { title: "Sessões ABA Diretas (ATs)", sessions: "Até 20h semanais", detail: "Check-in biométrico ativo com monitoramento in loco" },
    { title: "Fonoaudiologia Interdisciplinar", sessions: "1h a 2h semanais", detail: "Registro sequencial com foco em comunicação aumentativa" },
    { title: "Terapia Ocupacional c/ Integração Sensorial", sessions: "1h a 2h semanais", detail: "Sala certificada pela vigilância sanitária" }
  ];

  return (
    <div id="illus-coverage-guide" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3 flex items-center justify-between gap-3">
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold flex items-center gap-1.5">
            <ClipboardCheck className="h-5 w-5 text-[#20563D]" />
            Coberturas & Diretrizes ANS (Terapêuticas Interdisciplinares)
          </h4>
          <p className="text-slate-655 text-xs mt-1">Rol de procedimentos de saúde e regras de coparticipação aplicados in loco</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {specList.map((item, idx) => (
          <div key={idx} className="bg-[#EFF1F2]/80 p-4 border border-[#CFD2D6]/60 rounded-2xl flex flex-col justify-between">
            <div className="space-y-1">
              <span className="bg-[#20563D] text-white text-[8px] tracking-wider uppercase font-extrabold py-0.5 px-2 rounded-full inline-block">
                Especialidade Garantida
              </span>
              <h5 className="font-bold text-xs text-[#212529]">{item.title}</h5>
            </div>
            <div className="mt-2 text-xs font-semibold leading-relaxed border-t border-[#CFD2D6]/20 pt-2.5">
              <p className="text-[#20563D]">Carga Média: <strong className="font-bold">{item.sessions}</strong></p>
              <p className="text-gray-450 text-[10px] mt-0.5">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 7. ReceptionQuality: Boas Práticas do Ambiente Acolhedor de Entrada
 */
function ReceptionQuality() {
  return (
    <div id="illus-reception-quality" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3 flex items-center gap-2">
        <div className="p-1.5 bg-emerald-50 rounded-lg">
          <Building className="h-5 w-5 text-[#20563D]" />
        </div>
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold">
            Diretrizes do Hall de Recepção e Acolhimento
          </h4>
          <p className="text-slate-600 text-xs">A primeira impressão garante tranquilidade sensorial aos beneficiários e responsáveis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-50/75 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div>
            <span className="font-extrabold text-[#20563D] text-xs block mb-1">Aparelhagem Amortecedora</span>
            <p className="text-slate-650 text-xs leading-relaxed font-semibold">
              Isolamento de ar-condicionado de baixo ruído e colocação de borrachas amortecedoras nas portas principais.
            </p>
          </div>
          <span className="text-[9px] text-[#20563D] font-bold block mt-3">RDC nº 50/2002</span>
        </div>

        <div className="bg-slate-50/75 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div>
            <span className="font-extrabold text-[#20563D] text-xs block mb-1">Painéis Visuais Simples</span>
            <p className="text-slate-650 text-xs leading-relaxed font-semibold">
              Quadro ilustrativo em velcro descrevendo as salas de atendimento por cores facilitando a orientação do autista.
            </p>
          </div>
          <span className="text-[9px] text-[#20563D] font-bold block mt-3">Inclusão Ativa</span>
        </div>

        <div className="bg-slate-50/75 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div>
            <span className="font-extrabold text-[#20563D] text-xs block mb-1">Mobiliário Seguros</span>
            <p className="text-slate-650 text-xs leading-relaxed font-semibold">
              Móveis com esquinas em arco e estofados não-alérgicos, sem parafusos salientes ou cantos pontiagudos de metal.
            </p>
          </div>
          <span className="text-[9px] text-[#20563D] font-bold block mt-3">Segurança Física</span>
        </div>
      </div>

      <div className="text-[11px] font-sans font-semibold text-slate-650 leading-relaxed bg-[#EFF1F2]/80 border border-[#CFD2D6]/40 p-3.5 rounded-2xl">
        <strong>Seção 18.2:</strong> O tempo de espera na recepção de crianças em espectro autista deve ser reduzido ao mínimo técnico aceitável de 15 minutos, para mitigar estresse precoce anterior aos blocos.
      </div>
    </div>
  );
}

/**
 * 8. BiometricsFailsafe: Conciliação Biométrica e Falhas Frequentes
 */
function BiometricsFailsafe() {
  const [justifications, setJustifications] = useState<number>(3);

  return (
    <div id="illus-biometrics-failsafe" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3">
        <h4 className="text-[#212529] font-serif italic text-base font-bold flex items-center gap-1.5">
          <ShieldCheck className="h-5 w-5 text-[#20563D]" />
          Monitor de Failsafe Biométrico (Seção 18.4)
        </h4>
        <p className="text-slate-600 text-xs mt-1">Controle de conformidade mensal eletrônica por prestador credenciado</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#EFF1F2]/80 p-4 border border-[#CFD2D6]/60 rounded-2xl space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-[#CFD2D6]/20">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Faturamento Mensal</span>
            <span className="text-xs font-bold text-gray-700">Competência: Junho 2026</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>Sessões Presenciais Registradas:</span>
              <span>18 / 20</span>
            </div>
            <div className="flex justify-between text-xs font-bold text-[#20563D]">
              <span>Justificativas de Falha Realizadas:</span>
              <span>{justifications} / 10 Mês</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={() => justifications < 10 && setJustifications(justifications + 1)}
              disabled={justifications >= 10}
              className="py-1.5 px-3.5 bg-[#20563D] hover:bg-[#143D2A] disabled:bg-gray-300 text-white text-[11px] font-bold rounded-lg cursor-pointer transition-all shadow-xs"
            >
              Simular Registro de Justificativa
            </button>
            <button
              onClick={() => setJustifications(0)}
              className="py-1.5 px-3 bg-white border border-[#CFD2D6] hover:bg-slate-50 text-[11px] font-bold rounded-lg text-slate-700 cursor-pointer transition-all"
            >
              Zerar Histórico
            </button>
          </div>
        </div>

        <div className="border border-[#CFD2D6]/60 rounded-2xl p-4 bg-white space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#20563D] font-extrabold block">Alerta Limítrofe de Glosa</span>
          <p className="text-xs text-slate-755 leading-relaxed font-semibold">
            {justifications > 8 
              ? "🔴 Atenção Crítica! O prestador alcançou os limites de justificativas por fadiga sistêmica do mês. Novas sessões sem confirmação biométrica facial serão glosadas compulsoriamente."
              : justifications > 5
              ? "🟡 Alerta Moderado. Histórico de instabilidade do validador in loco. É recomendável verificar as redes de conectividade Wi-fi escolares ou internas."
              : "🟢 Regular. Taxa de conformidade de preenchimento facial dentro do teto estipulado pela operadora."
            }
          </p>
          <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
            * Lembre-se, as justificativas manuais devem constar com anexos robustos de fotos ou diários datados no ato de conciliação.
          </p>
        </div>
      </div>
    </div>
  );
}

function PriorAuthJourney() {
  const steps = [
    { step: "1. Solicitação Médica", desc: "Médico assistente emite laudo legível com diagnóstico (CID/DSM-V) e terapias indicadas." },
    { step: "2. Entrada pelo Beneficiário ou Clínica", desc: "Envio via App Unimed Natal Cliente, portal web ou direcionamento pela clínica." },
    { step: "3. Acolhimento e Auditoria Prévia", desc: "Para novos beneficiários, acolhimento inicial no Núcleo de Cuidado Integrado e análise técnica da requisição." },
    { step: "4. Autorização e Encaminhamento", desc: "Acompanhamento em tempo real pelo aplicativo e direcionamento para a rede credenciada conforme região." }
  ];

  return (
    <div id="illus-prior-auth-journey" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="flex items-center gap-2 border-b border-[#CFD2D6]/40 pb-3">
        <CheckCircle className="h-5 w-5 text-[#20563D]" />
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold">Jornada do Cliente e Fluxo de Autorização Prévia (Capítulo 19)</h4>
          <p className="text-slate-600 text-xs mt-0.5">Etapas padronizadas para solicitação, auditoria médica prévia e liberação assistencial</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        {steps.map((s, idx) => (
          <div key={idx} className="bg-[#EFF1F2]/60 p-4 rounded-2xl border border-[#CFD2D6]/50 space-y-2">
            <span className="text-[10px] font-mono font-extrabold text-[#20563D] uppercase tracking-wider block bg-white/80 px-2 py-0.5 rounded-md w-fit">Etapa 0{idx + 1}</span>
            <h5 className="font-bold text-xs text-[#212529]">{s.step}</h5>
            <p className="text-[11px] text-slate-700 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 9. NotCredentialedForbidden: Restrições de Profissionais sem Cadastro formal (Seção 6.1)
 */
function NotCredentialedForbidden() {
  return (
    <div id="illus-not-credentialed-forbidden" className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs text-left space-y-4">
      <div className="border-b border-[#CFD2D6]/40 pb-3 flex items-center gap-2">
        <div className="p-1.5 bg-red-50 rounded-lg">
          <AlertOctagon className="h-5 w-5 text-red-700" />
        </div>
        <div>
          <h4 className="text-[#212529] font-serif italic text-base font-bold">
            Impeditivos Legais: Atendimento por Profissionais Não Credenciados
          </h4>
          <p className="text-slate-600 text-xs">Importantes blindagens ético-financeiras integradas ao programa TEAmparo</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-red-100 bg-red-50/30 rounded-2xl p-4 space-y-2.5">
          <h5 className="text-red-950 font-serif italic font-bold text-xs uppercase tracking-wide border-b border-red-100 pb-1 flex items-center gap-1.5">
            🛑 Vedações Fundamentais
          </h5>
          <ul className="space-y-1.5">
            <li className="text-[11px] text-red-950 flex items-start gap-1.5 leading-relaxed font-semibold">
              <span className="text-red-700 mt-1 shrink-0">•</span>
              <span>Proibido atendimento realizado por estagiários sem supervisão direta e física em consultório.</span>
            </li>
            <li className="text-[11px] text-red-950 flex items-start gap-1.5 leading-relaxed font-semibold">
              <span className="text-red-700 mt-1 shrink-0">•</span>
              <span>Proibido o faturamento de consultas prestadas por profissionais que não constam no cadastro prévio da operadora.</span>
            </li>
            <li className="text-[11px] text-red-950 flex items-start gap-1.5 leading-relaxed font-semibold">
              <span className="text-red-700 mt-1 shrink-0">•</span>
              <span>Proibido o repasse de logins/senhas ou compartilhamento de biometrias faciais.</span>
            </li>
          </ul>
        </div>

        <div className="border border-emerald-100 bg-emerald-50/20 rounded-2xl p-4 space-y-2.5">
          <h5 className="text-[#20563D] font-serif italic font-bold text-xs uppercase tracking-wide border-b border-emerald-100 pb-1 flex items-center gap-1.5">
            ✨ Fluxo Autorizado
          </h5>
          <ul className="space-y-1.5">
            <li className="text-[11px] text-[#20563D] flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>O profissional requer o credenciamento prévio no conselho interno TEAmparo de forma oficial.</span>
            </li>
            <li className="text-[11px] text-[#20563D] flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Participa das capacitações obrigatórias sobre regulamentos da ANS e do código ético.</span>
            </li>
            <li className="text-[11px] text-[#20563D] flex items-start gap-1.5 leading-relaxed font-semibold">
              <CheckCircle className="h-3.5 w-3.5 text-[#20563D] shrink-0 mt-0.5" />
              <span>Tem o seu perfil cadastrado no validador biométrico facial da Unimed Natal em menos de 48h.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
