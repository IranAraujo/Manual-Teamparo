/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Calculator, 
  Search, 
  CheckSquare, 
  Clock, 
  Clock3, 
  AlertTriangle, 
  ThumbsUp, 
  ArrowRight,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { codeGlosaTable } from '../data/manualContent';

export default function QuickTools() {
  const [activeTab, setActiveTool] = useState<'calc' | 'tiss' | 'checklist' | 'delay'>('calc');

  return (
    <div id="quick-tools-container" className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
      <div className="bg-emerald-800 p-6 text-white text-left">
        <h3 id="quick-tools shadow" className="text-xl font-bold tracking-tight">Ferramentas de Apoio Técnico</h3>
        <p className="text-emerald-100 text-sm mt-1">Calculadoras e utilitários interativos com base em parâmetros da Unimed Natal</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 bg-emerald-50/50 p-1">
        <button
          id="tab-calc"
          onClick={() => setActiveTool('calc')}
          className={`flex-1 py-3 px-2 text-xs font-semibold rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'calc' 
              ? 'bg-white text-emerald-800 shadow-sm border border-emerald-100/50' 
              : 'text-gray-600 hover:text-emerald-800'
          }`}
        >
          <Calculator className="h-4 w-4" />
          <span>Supervisão CASP</span>
        </button>
        <button
          id="tab-delay"
          onClick={() => setActiveTool('delay')}
          className={`flex-1 py-3 px-2 text-xs font-semibold rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'delay' 
              ? 'bg-white text-emerald-800 shadow-sm border border-emerald-100/50' 
              : 'text-gray-600 hover:text-emerald-800'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>Tolerância de Atraso</span>
        </button>
        <button
          id="tab-tiss"
          onClick={() => setActiveTool('tiss')}
          className={`flex-1 py-3 px-2 text-xs font-semibold rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'tiss' 
              ? 'bg-white text-emerald-800 shadow-sm border border-emerald-100/50' 
              : 'text-gray-600 hover:text-emerald-800'
          }`}
        >
          <Search className="h-4 w-4" />
          <span>Consultar TISS</span>
        </button>
        <button
          id="tab-checklist"
          onClick={() => setActiveTool('checklist')}
          className={`flex-1 py-3 px-2 text-xs font-semibold rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'checklist' 
              ? 'bg-white text-emerald-800 shadow-sm border border-emerald-100/50' 
              : 'text-gray-600 hover:text-emerald-800'
          }`}
        >
          <CheckSquare className="h-4 w-4" />
          <span>Validador Registro</span>
        </button>
      </div>

      {/* Tool Content */}
      <div className="p-6">
        {activeTab === 'calc' && <SupervisaoCalculator />}
        {activeTab === 'delay' && <DelayCalculator />}
        {activeTab === 'tiss' && <TISSGlosaSearch />}
        {activeTab === 'checklist' && <ProntuarioChecklist />}
      </div>
    </div>
  );
}

// 1. Supervisão CASP Calculator
function SupervisaoCalculator() {
  const [directHours, setDirectHours] = useState<number>(20);
  
  // Suggested support range: 10% to 20%
  const minSupervision = directHours * 0.1;
  const maxSupervision = directHours * 0.2;

  return (
    <div id="supervisao-calc-view" className="text-left space-y-4">
      <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
        <Calculator className="h-5 w-5 text-emerald-700" />
        <h4>Calculadora de Supervisão Técnica (CASP 2024)</h4>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">
        Com base nas recomendações científicas (CASP, 2024), indica-se uma proporção de 
        <strong> 10% a 20%</strong> de horas de supervisão em relação às horas de intervenção direta do aplicador (AT).
      </p>

      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 space-y-3">
        <label htmlFor="directHoursInput" className="block text-sm font-semibold text-emerald-950">
          Horas de Intervenção Direta do AT Aplicador (por semana):
        </label>
        <div className="flex items-center gap-3">
          <input
            id="directHoursInput"
            type="number"
            min={1}
            max={100}
            value={directHours || ''}
            onChange={(e) => setDirectHours(Number(e.target.value))}
            className="w-24 bg-white border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent text-emerald-950 font-bold"
          />
          <span className="text-gray-600 text-sm font-medium">horas semanais</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Supervisão Mínima (10%)</span>
          <span className="text-2xl font-extrabold text-emerald-700 mt-1">{minSupervision.toFixed(1)} h</span>
          <span className="text-xs text-gray-600 mt-1">Sugerido para casos leves/estabilizados</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Supervisão Máxima (20%)</span>
          <span className="text-2xl font-extrabold text-emerald-800 mt-1">{maxSupervision.toFixed(1)} h</span>
          <span className="text-xs text-gray-600 mt-1">Indicado para picos de crise ou início do PTI</span>
        </div>
      </div>

      <div className="flex items-start gap-2 bg-yellow-50 p-3 rounded-lg text-xs text-yellow-800 border border-yellow-100">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        <p>
          <strong>Nota institucional Unimed:</strong> A proporção de supervisores pode variar com base nas necessidades clínicas do beneficiário. A ciência da família sobre o PTI e faturamento de supervisões deve constar sempre assinada.
        </p>
      </div>
    </div>
  );
}

// 2. Delay Calculator
function DelayCalculator() {
  const [sessionMinutes, setSessionMinutes] = useState<number>(60);
  const maxDelay = sessionMinutes * 0.25;

  return (
    <div id="delay-calc-view" className="text-left space-y-4">
      <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
        <Clock3 className="h-5 w-5 text-emerald-700" />
        <h4>Tolerância de Atraso e Tempo Efetivo</h4>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">
        A política institucional Unimed Natal admite uma tolerância máxima de atraso correspondente de 
        <strong> até 25% da duração contratual</strong>. Essa tolerância aplica-se apenas ao primeiro atendimento de blocos consecutivos.
      </p>

      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 space-y-3">
        <label className="block text-sm font-semibold text-emerald-950">
          Selecione a Duração Contratada da Sessão:
        </label>
        <div className="flex gap-2">
          {[40, 45, 60, 120].map((min) => (
            <button
              id={`duration-btn-${min}`}
              key={min}
              onClick={() => setSessionMinutes(min)}
              className={`flex-1 py-2 px-3 text-sm font-bold rounded-lg border transition-all ${
                sessionMinutes === min
                  ? 'bg-emerald-800 text-white border-emerald-800'
                  : 'bg-white text-emerald-950 border-gray-200 hover:bg-emerald-50'
              }`}
            >
              {min} min
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex flex-col">
          <span className="text-xs font-semibold text-red-700 uppercase tracking-wider">Atraso Máximo Admitido</span>
          <span className="text-2xl font-extrabold text-red-800 mt-1">{maxDelay.toFixed(0)} min</span>
          <span className="text-xs text-red-600 mt-1">Limite (25% do tempo)</span>
        </div>
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex flex-col">
          <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Mínimo de Sessão Efetiva</span>
          <span className="text-2xl font-extrabold text-emerald-800 mt-1">{(sessionMinutes - maxDelay).toFixed(0)} min</span>
          <span className="text-xs text-emerald-600 mt-1">Para justificar o faturamento</span>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2 text-xs text-gray-600">
        <p className="font-semibold text-emerald-950">Regras Importantes (Seção 4.4):</p>
        <ul className="list-disc pl-4 space-y-1">
          <li>Nas sessões consecutivas de ABA, o atraso é avaliado exclusivamente na primeira hora;</li>
          <li>A segunda sessão deve iniciar e transcorrer integralmente conforme agendado;</li>
          <li>A atraso pontual aceito na regra não pode se tornar uma prática recorrente ou hábito da clínica.</li>
        </ul>
      </div>
    </div>
  );
}

// 3. TISS Search Tool
function TISSGlosaSearch() {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredCodes = codeGlosaTable.filter(item => 
    item.code.includes(searchTerm) || 
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="tiss-search-view" className="text-left space-y-4">
      <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
        <Search className="h-5 w-5 text-emerald-700" />
        <h4>Busca Reversa de Motivos de Glosa TISS (ANS)</h4>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">
        Consulte os códigos oficiais da Tabela 38 da ANS aplicados pela auditoria de contas da Unimed Natal em caso de não conformidades assistenciais.
      </p>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <input
          id="tiss-search-input"
          type="text"
          placeholder="Pesquisar por código (ex: 1314) ou palavra (ex: assinatura)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent text-emerald-950"
        />
      </div>

      {/* Results grid */}
      <div className="max-h-60 overflow-y-auto border border-gray-100 rounded-xl divide-y divide-gray-100">
        {filteredCodes.length > 0 ? (
          filteredCodes.map((item) => (
            <div id={`code-row-${item.code}`} key={item.code} className="p-3 hover:bg-emerald-50/30 flex items-start gap-4 transition-all">
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold px-2.5 py-1 rounded-md shrink-0 font-mono">
                TISS {item.code}
              </span>
              <span className="text-sm text-gray-700 font-medium leading-relaxed">{item.description}</span>
            </div>
          ))
        ) : (
          <div className="p-6 text-center text-gray-600 text-sm">
            Nenhum motivo de glosa encontrado para "{searchTerm}".
          </div>
        )}
      </div>

      <div className="bg-red-50 p-3 rounded-lg border border-red-100 flex items-start gap-2 text-xs">
        <TrendingDown className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
        <p className="text-red-800 text-left">
          <strong>CM100 (Sem biometria facial):</strong> É o código de ocorrência de glosa automatizada do sistema quando o check-out do paciente não é finalizado eletronicamente.
        </p>
      </div>
    </div>
  );
}

// 4. Progress Note (Prontuário) Checklist Validator
interface CheckItem {
  id: number;
  label: string;
  important: string;
  mandatory: boolean;
}

function ProntuarioChecklist() {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const items: CheckItem[] = [
    {
      id: 1,
      label: "1. Identificação do Atendimento",
      important: "Indicação explícita da data, horário inicial e final, profissional encarregado assinado e carimbado, modalidade e tempo real.",
      mandatory: true
    },
    {
      id: 2,
      label: "2. Descrição Objetiva da Intervenção",
      important: "Quais as atividades executadas na sessão baseadas nas metas ativas do PTI? Quais abordagens técnicas estruturais sofreram adaptações?",
      mandatory: true
    },
    {
      id: 3,
      label: "3. Resposta do Beneficiário",
      important: "Qual foi o nível de engajamento social do menor, cooperatividade comportamental e barreiras na execução.",
      mandatory: true
    },
    {
      id: 4,
      label: "4. Desempenho Funcional",
      important: "Qual habilidade cognitiva, comportamental, tátil, social ou motora foi demonstrada e generalizada?",
      mandatory: true
    },
    {
      id: 5,
      label: "5. Intercorrências",
      important: "Registros e notas sobre eventuais picos de choro, crises agudas, recusas extremas ou problemas médicos; colocar 'Sem intercorrências' se normal.",
      mandatory: true
    },
    {
      id: 6,
      label: "6. Registro de Orientações Familiares",
      important: "Instruções explícitas de conduta e manejo domiciliar passadas aos pais ao final do atendimento.",
      mandatory: true
    }
  ];

  const handleToggle = (id: number) => {
    if (checkedItems.includes(id)) {
      setCheckedItems(checkedItems.filter(item => item !== id));
    } else {
      setCheckedItems([...checkedItems, id]);
    }
  };

  const isFullyCompliant = checkedItems.length === items.length;

  return (
    <div id="prontuario-checklist-view" className="text-left space-y-4">
      <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
        <CheckSquare className="h-5 w-5 text-emerald-700" />
        <h4>Validador de Evolução Diária (Seção 5.4)</h4>
      </div>
      <p className="text-gray-650 text-sm leading-relaxed">
        Selecione os elementos de sua evolução diária para verificar se a mesma está em **estrita conformidade técnico-assistencial** contra glosas de prontuário (Seção 14.1):
      </p>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            id={`checklist-item-${item.id}`}
            key={item.id}
            onClick={() => handleToggle(item.id)}
            className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-3 select-none ${
              checkedItems.includes(item.id)
                ? 'bg-emerald-50/60 border-emerald-350 shadow-sm'
                : 'bg-white border-gray-150 hover:bg-gray-50'
            }`}
          >
            <input
              id={`chk-${item.id}`}
              type="checkbox"
              checked={checkedItems.includes(item.id)}
              onChange={() => {}} // handled by div click
              className="mt-1 accent-emerald-800 h-4 w-4 shrink-0 rounded cursor-pointer"
            />
            <div className="space-y-1">
              <span className="block text-sm font-bold text-emerald-950">{item.label}</span>
              <span className="block text-xs text-gray-600 leading-relaxed">{item.important}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        {isFullyCompliant ? (
          <div className="bg-emerald-50 border border-emerald-250 p-4 rounded-xl flex items-center gap-3 text-emerald-800 animate-fade-in">
            <ShieldCheck className="h-7 w-7 text-emerald-700 shrink-0" />
            <div>
              <p className="text-sm font-bold">Evolução Diária 100% Em Conformidade!</p>
              <p className="text-xs text-emerald-700 mt-0.5">O registro contendo todos os 6 tópicos do manual está blindado contra motivos de glosa técnica.</p>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-center gap-3 text-gray-600">
            <AlertTriangle className="h-7 w-7 text-yellow-600 shrink-0" />
            <div>
              <p className="text-sm font-bold text-gray-900">Itens Pendentes ({items.length - checkedItems.length})</p>
              <p className="text-xs text-gray-600 mt-0.5">Evoluções com falta de tópicos essenciais são passiveis de glosas pela auditoria concurrente/retrospectiva.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
