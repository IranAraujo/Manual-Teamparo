/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  directorateAndCredits 
} from '../data/manualContent';
import { 
  Award, 
  Users, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Database,
  Building,
  CheckCircle,
  Stethoscope,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface Props {
  onStartGuide: () => void;
}

export default function Intro({ onStartGuide }: Props) {
  const [showAuthors, setShowAuthors] = useState<boolean>(true);

  return (
    <div id="intro-panel" className="space-y-8 animate-fade-in text-left">
      {/* Visual Brand Welcome Hero */}
      <div className="bg-[#EAECEE] p-8 md:p-12 rounded-[32px] text-[#212529] relative overflow-hidden shadow-sm border border-[#CFD2D6]">
        {/* Decorative circle vectors */}
        <div className="absolute top-0 right-0 -mut-24 -mr-24 w-80 h-80 bg-[#20563D]/10 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-60 h-60 bg-[#49705E]/10 rounded-full blur-2xl opacity-50" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="flex flex-wrap gap-2 animate-pulse-slow">
            <span className="inline-block bg-white/60 backdrop-blur-xs text-[#212529] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-[#CFD2D6]/40">
              Gestão 2025-2028
            </span>
            <span className="inline-block bg-[#20563D] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-transparent">
              Programa de Qualidade
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif italic font-bold tracking-tight leading-tight text-[#212529]">
            Manual de Diretrizes e Boas Práticas
          </h1>
          <p className="text-[#212529]/80 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
            Um guia regulado focado em prestadores de terapias especializadas para neurodivergentes de Natal/RN. Organizado de forma intuitiva, digitalizada e interativa de acordo com os preceitos da ANS e ANVISA.
          </p>

          <div className="flex gap-3 pt-3 flex-wrap">
            <button
              id="btn-start-reading"
              type="button"
              onClick={onStartGuide}
              className="py-3.5 px-8 bg-[#20563D] hover:bg-[#143D2A] text-white text-xs font-semibold uppercase tracking-wide shadow-md hover:shadow-lg rounded-full active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Navegar pelos Capítulos</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Core Operational Figures Cards Grid */}
      <h3 className="text-[#212529] font-serif italic font-bold text-2xl border-b border-[#CFD2D6] pb-1.5 flex items-center gap-2 mt-6">
        <Award className="h-6 w-6 text-[#20563D]" />
        Figuras Operacionais Chave para as Clínicas
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Tolerância Máxima</span>
          <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">Até 25%</span>
          <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
            De atraso admitido exclusivamente na primeira hora de sessões de bloco consecutivas.
          </span>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Guarda de Prontuários</span>
          <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">20a / Perm.</span>
          <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
            20 anos para prontuários físicos em papel e permanente para prontuários digitais.
          </span>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Supervisão Técnica</span>
          <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">10% a 20%</span>
          <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
            Indicados entre 1h e 2h de supervisores para cada 10h de prestação do AT (CASP 2024).
          </span>
        </div>
        <div className="bg-white p-6 rounded-[32px] border border-[#CFD2D6] shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-[10px] text-[#20563D] font-extrabold uppercase tracking-wider">Falhas Biométricas</span>
          <span className="text-3xl font-serif italic font-bold text-[#20563D] mt-2">Até 10 / Mês</span>
          <span className="text-xs text-[#212529]/80 font-medium leading-relaxed mt-2">
            Justificativas manuais permitidas de controle por profissional a cada ciclo de renovação.
          </span>
        </div>
      </div>

      {/* Directorate and Credits collaspsible Section (Page 2 text) */}
      <div className="bg-white p-6 md:p-8 rounded-[32px] border border-[#CFD2D6] shadow-xs space-y-4">
        <button
          id="btn-toggle-authors"
          type="button"
          onClick={() => setShowAuthors(!showAuthors)}
          className="w-full text-left flex items-start justify-between gap-4 font-bold select-none border-b border-[#CFD2D6]/50 pb-3"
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
                        <MapPin className="h-4 w-4 text-[#20563D] shrink-0" />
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
