/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  FileText, 
  UserCheck, 
  Calendar, 
  Plus, 
  Trash2, 
  Download, 
  Check, 
  FileSignature, 
  CheckSquare, 
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';
import { anexo1Template, anexo2Schema, anexo3Schema } from '../data/manualContent';

function printDocument(title: string, contentHtml: string) {
  // Save original body class and title
  const originalTitle = document.title;
  document.title = title;

  // Create style element to target @media print and format the print layout
  const styleEl = document.createElement('style');
  styleEl.id = 'print-document-styles';
  styleEl.innerHTML = `
    @media print {
      /* Hide all existing elements in the body */
      body > :not(#print-document-root) {
        display: none !important;
      }
      
      /* Format the print container */
      #print-document-root {
        display: block !important;
        position: absolute !important;
        left: 0 !important;
        top: 0 !important;
        width: 100% !important;
        height: auto !important;
        background: white !important;
        color: #212529 !important;
        margin: 0 !important;
        padding: 20px !important;
        font-family: 'Inter', -apple-system, sans-serif !important;
        font-size: 13px !important;
        line-height: 1.5 !important;
      }

      /* Specific style definitions for printing contents */
      .header {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        border-bottom: 2px solid #00965C !important;
        padding-bottom: 12px !important;
        margin-bottom: 20px !important;
      }
      .header-logo {
        background-color: #00965C !important;
        padding: 8px 15px !important;
        border-radius: 6px !important;
        color: white !important;
        font-weight: 800 !important;
        font-size: 18px !important;
        letter-spacing: -0.5px !important;
        display: inline-block !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .header-logo-sub {
        font-size: 8px !important;
        text-transform: uppercase !important;
        font-weight: bold !important;
        margin-left: 5px !important;
        vertical-align: middle !important;
      }
      .header-title-container {
        text-align: right !important;
      }
      .header-project {
        font-size: 10px !important;
        text-transform: uppercase !important;
        font-weight: bold !important;
        color: #20563D !important;
        letter-spacing: 1px !important;
      }
      .header-manual {
        font-size: 13px !important;
        font-weight: 600 !important;
        color: #6c757d !important;
      }
      .doc-title {
        font-size: 15px !important;
        font-weight: 800 !important;
        color: #212529 !important;
        text-transform: uppercase !important;
        margin-bottom: 20px !important;
        border-bottom: 1px solid #dee2e6 !important;
        padding-bottom: 8px !important;
      }
      .grid {
        display: grid !important;
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 15px !important;
        margin-bottom: 20px !important;
      }
      .grid-full {
        grid-column: span 2 !important;
      }
      .field-box {
        border: 1px solid #ced4da !important;
        border-radius: 6px !important;
        padding: 10px !important;
        background-color: #f8f9fa !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .field-label {
        font-size: 10px !important;
        font-weight: 700 !important;
        color: #495057 !important;
        text-transform: uppercase !important;
        margin-bottom: 4px !important;
      }
      .field-value {
        font-size: 13px !important;
        font-weight: 500 !important;
        color: #212529 !important;
      }
      .text-block {
        border: 1px solid #ced4da !important;
        border-radius: 6px !important;
        padding: 12px !important;
        background-color: #ffffff !important;
        margin-bottom: 15px !important;
        white-space: pre-wrap !important;
      }
      .text-block-title {
        font-weight: 700 !important;
        font-size: 11px !important;
        color: #20563D !important;
        text-transform: uppercase !important;
        margin-bottom: 6px !important;
      }
      .table-container {
        margin-bottom: 20px !important;
      }
      table {
        width: 100% !important;
        border-collapse: collapse !important;
      }
      th, td {
        border: 1px solid #dee2e6 !important;
        padding: 8px 10px !important;
        text-align: left !important;
      }
      th {
        background-color: #f1f3f5 !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        text-transform: uppercase !important;
        color: #495057 !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .terms-text {
        font-size: 12px !important;
        line-height: 1.6 !important;
        color: #495057 !important;
        margin-bottom: 20px !important;
        text-align: justify !important;
      }
      .signatures-area {
        margin-top: 30px !important;
        display: grid !important;
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 40px !important;
      }
      .signature-line {
        border-top: 1px solid #495057 !important;
        margin-top: 40px !important;
        text-align: center !important;
        padding-top: 6px !important;
        font-size: 11px !important;
        font-weight: 600 !important;
        color: #495057 !important;
      }
      .signature-signed {
        font-style: italic !important;
        font-weight: bold !important;
        font-size: 13px !important;
        color: #1c3d5a !important;
        text-align: center !important;
        height: 35px !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        line-height: 1.2 !important;
      }
      .badge {
        background-color: #e6f4ea !important;
        color: #137333 !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        padding: 2px 6px !important;
        border-radius: 4px !important;
        text-transform: uppercase !important;
        display: inline-block !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .badge-red {
        background-color: #fce8e6 !important;
        color: #c5221f !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .total-box {
        display: flex !important;
        justify-content: space-between !important;
        padding: 10px 15px !important;
        background-color: #e6f4ea !important;
        border: 1px solid #137333 !important;
        border-radius: 6px !important;
        font-weight: 700 !important;
        color: #137333 !important;
        margin-top: 15px !important;
        font-size: 14px !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // Create print target element in the main document
  const printEl = document.createElement('div');
  printEl.id = 'print-document-root';
  printEl.innerHTML = contentHtml;
  document.body.appendChild(printEl);

  // Trigger browser print
  window.print();

  // Restore state after interaction completes
  setTimeout(() => {
    document.title = originalTitle;
    document.getElementById('print-document-styles')?.remove();
    document.getElementById('print-document-root')?.remove();
  }, 1500);
}

export default function AuditForms() {
  const [activeAnexo, setActiveAnexo] = useState<'anexo1' | 'anexo2' | 'anexo3'>('anexo1');
  const [showToast, setShowToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => {
      setShowToast(null);
    }, 3500);
  };

  return (
    <div id="forms-section" className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="text-left">
          <h2 id="forms-title" className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
            Modelos de Formulários e Anexos Oficiais
          </h2>
          <p className="text-slate-600 text-sm mt-1">Preencha de forma interativa, simule assinaturas e exporte os documentos contidos no manual</p>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-2 bg-slate-200/60 p-1.5 rounded-xl border border-slate-200 self-start">
          <button
            id="btn-anexo1"
            onClick={() => setActiveAnexo('anexo1')}
            className={`py-2 px-3.5 text-xs font-bold rounded-lg transition-all ${
              activeAnexo === 'anexo1'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-700 hover:text-emerald-800'
            }`}
          >
            Anexo 1 - Termo
          </button>
          <button
            id="btn-anexo2"
            onClick={() => setActiveAnexo('anexo2')}
            className={`py-2 px-3.5 text-xs font-bold rounded-lg transition-all ${
              activeAnexo === 'anexo2'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-700 hover:text-emerald-800'
            }`}
          >
            Anexo 2 - Auditoria
          </button>
          <button
            id="btn-anexo3"
            onClick={() => setActiveAnexo('anexo3')}
            className={`py-2 px-3.5 text-xs font-bold rounded-lg transition-all ${
              activeAnexo === 'anexo3'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-700 hover:text-emerald-800'
            }`}
          >
            Anexo 3 - Frequência
          </button>
        </div>
      </div>

      {/* Forms Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 md:p-8">
        {activeAnexo === 'anexo1' && <Anexo1Form onToast={triggerToast} />}
        {activeAnexo === 'anexo2' && <Anexo2Form onToast={triggerToast} />}
        {activeAnexo === 'anexo3' && <Anexo3Form onToast={triggerToast} />}
      </div>

      {/* Toast Alert */}
      {showToast && (
        <div id="toast-notif" className="fixed bottom-6 right-6 bg-slate-900 text-white py-3.5 px-5 rounded-xl shadow-lg border border-slate-700 z-50 flex items-center gap-3 animate-slide-in">
          <div className="bg-emerald-500 rounded-full p-1 text-white">
            <Check className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold">{showToast}</span>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// ANEXO 1 - EXEMPLO DO TERMO DE COMPROMISSO
// ----------------------------------------------------
function Anexo1Form({ onToast }: { onToast: (msg: string) => void }) {
  const [paciente, setPaciente] = useState<string>('Iran Santos de Araujo');
  const [repLegal, setRepLegal] = useState<string>('Maria Aparecida Araujo');
  const [terapia, setTerapia] = useState<string>('Terapia Ocupacional & Fonoaudiologia (ABA)');
  const [dataTermo, setDataTermo] = useState<string>('2026-06-16');
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [signed, setSigned] = useState<boolean>(false);

  const prefillSample = () => {
    setPaciente('Mateus Araujo Santos');
    setRepLegal('Iran S. Araujo');
    setTerapia('Terapia Comportamental Intensiva ABA');
    setDataTermo('2026-06-16');
    onToast("Formulário preenchido com dados de teste do TEAmparo!");
  };

  const handleExport = () => {
    if (!consentChecked) {
      alert("Por favor, declare concordância com os termos de compromisso.");
      return;
    }
    
    const clausesHtml = anexo1Template.clauses.map((clause, index) => `
      <div style="margin-bottom: 12px; display: flex; align-items: start; gap: 10px;">
        <span style="font-weight: bold; color: #00965C; min-width: 20px;">[ ${index + 1} ]</span>
        <div style="font-size: 11.5px; color: #333;">${clause}</div>
      </div>
    `).join('');

    const contentHtml = `
      <div class="header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=23005497&t=1781655811412" alt="Unimed Natal" style="height: 38px; width: auto; object-fit: contain; filter: drop-shadow(0px 1px 1px rgba(0,0,0,0.1));" />
        </div>
        <div class="header-title-container">
          <div class="header-project">PROGRAMA TEAMPARO</div>
          <div class="header-manual">Guia de Diretrizes Técnicas</div>
        </div>
      </div>

      <div class="doc-title">ANEXO 1 - TERMO DE COMPROMISSO DE ADERÊNCIA E CO-ASSISTÊNCIA</div>
      
      <p class="terms-text" style="font-style: italic; background: #f8f9fa; padding: 12px; border-left: 3px solid #00965C; border-radius: 4px;">
        "${anexo1Template.disclaimer}"
      </p>

      <div class="grid" style="margin-top: 20px; margin-bottom: 25px;">
        <div class="field-box">
          <div class="field-label">Paciente / Beneficiário</div>
          <div class="field-value">${paciente || 'Não informado'}</div>
        </div>
        <div class="field-box">
          <div class="field-label">Responsável Legal / Representante</div>
          <div class="field-value">${repLegal || 'Não informado'}</div>
        </div>
        <div class="field-box grid-full" style="margin-top: 5px;">
          <div class="field-label">Especialidade / Terapias Indicadas</div>
          <div class="field-value">${terapia || 'Não informado'}</div>
        </div>
      </div>

      <div style="margin-top: 20px;">
        <h4 style="font-size: 12px; text-transform: uppercase; color: #212529; font-weight: bold; border-bottom: 1px solid #dee2e6; padding-bottom: 6px; margin-bottom: 15px;">
          Compromissos do Enquadre Clínico (Seção 8.2)
        </h4>
        ${clausesHtml}
      </div>

      <div style="margin-top: 30px; font-size: 11.5px; color: #495560; text-align: justify; line-height: 1.6;">
        Declaro que como representante legal de <strong>${paciente || "[Nome do Paciente]"}</strong>, li e estou plenamente ciente das regras de assiduidade, tolerância de atraso e termos contratuais de faturamento de terapias especiais.
      </div>

      <div class="signatures-area" style="margin-top: 50px;">
        <div>
          <div class="signature-signed">
            ${signed ? `<span>Digitamente Assinado por</span><span style="font-size: 13px; text-transform: uppercase; color: #00965C; font-weight: bold;">${repLegal}</span>` : '<span style="color: #adb5bd; font-size: 11px;">Pendente de Assinatura</span>'}
          </div>
          <div class="signature-line">
            Assinatura do Responsável Legal<br>CPF: ${signed ? '***.***.***-**' : '_______________________'}
          </div>
        </div>
        <div>
          <div class="signature-signed" style="color: #6c757d; font-size: 11px;">
            Guia de Diretrizes Unimed Natal
          </div>
          <div class="signature-line" style="margin-top: 45px;">
            Data de Referência: ${dataTermo ? new Date(dataTermo).toLocaleDateString("pt-BR") : new Date().toLocaleDateString("pt-BR")}
          </div>
        </div>
      </div>
    `;

    printDocument("Anexo1_Termo_de_Compromisso_" + (paciente ? paciente.replace(/\s+/g, '_') : 'paciente'), contentHtml);
    onToast("Anexo 1 - Termo de Compromisso exportado com sucesso em PDF!");
  };

  return (
    <div id="anexo1-panel" className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
        <div>
          <h3 className="text-emerald-950 font-bold text-lg font-sans flex items-center gap-2">
            <FileText className="h-5 w-5 text-emerald-800" />
            {anexo1Template.title}
          </h3>
          <p className="text-emerald-800 text-xs mt-1">{anexo1Template.subtitle}</p>
        </div>
        <button
          id="anexo1-prefill"
          type="button"
          onClick={prefillSample}
          className="py-2 px-3 text-xs bg-emerald-800 text-white rounded-lg font-bold hover:bg-emerald-900 transition-all flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Dados do TEAmparo</span>
        </button>
      </div>

      <p className="text-gray-600 text-xs italic bg-slate-55 p-3.5 rounded-xl border border-slate-100 leading-relaxed font-medium">
        "{anexo1Template.disclaimer}"
      </p>

      {/* Editable Fields grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/50 p-5 rounded-xl border border-gray-150">
        <div className="space-y-1.5">
          <label htmlFor="pacienteAnexo1" className="block text-xs font-bold text-slate-700">Nome do Paciente / Beneficiário:</label>
          <input
            id="pacienteAnexo1"
            type="text"
            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-slate-800 font-semibold"
            value={paciente}
            onChange={(e) => setPaciente(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="repAnexo1" className="block text-xs font-bold text-slate-700">Representante Técnico / Responsável:</label>
          <input
            id="repAnexo1"
            type="text"
            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-slate-800 font-semibold"
            value={repLegal}
            onChange={(e) => setRepLegal(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="terapiaAnexo1" className="block text-xs font-bold text-slate-700">Terapia / Especialidades indicadas:</label>
          <input
            id="terapiaAnexo1"
            type="text"
            className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-slate-800 font-semibold"
            value={terapia}
            onChange={(e) => setTerapia(e.target.value)}
          />
        </div>
      </div>

      {/* Clauses loop */}
      <div className="space-y-3.5">
        <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-1 flex items-center gap-1.5">
          <CheckSquare className="h-4 w-4 text-emerald-800" />
          Cláusulas e Compromissos do Enquadre Clínico (Seção 8.2)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {anexo1Template.clauses.map((clause, index) => (
            <div id={`anexo1-clause-${index}`} key={index} className="p-3 bg-slate-50 rounded-xl border border-gray-100 flex items-start gap-3">
              <span className="font-mono text-xs font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md shrink-0">
                {index + 1}
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">{clause}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Signature and Confirmation */}
      <div className="bg-slate-50 p-5 rounded-2xl border border-gray-150 flex flex-col md:flex-row gap-5 items-center justify-between">
        <div className="flex items-start gap-3 text-left">
          <input
            id="consentAnexo1"
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="mt-1 h-5 w-5 accent-emerald-800 rounded cursor-pointer shrink-0"
          />
          <div>
            <label htmlFor="consentAnexo1" className="text-xs font-semibold text-slate-700 leading-relaxed cursor-pointer select-none">
              Declaro que como representante legal de <strong>{paciente || "[Nome do Paciente]"}</strong>, li e estou plenamente ciente das regras de assiduidade, tolerância de atraso e termos contratuais de faturamento de terapias especiais.
            </label>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="w-56 h-12 bg-white rounded-lg border border-dashed border-gray-300 flex items-center justify-center relative cursor-pointer" onClick={() => setSigned(!signed)}>
            {signed ? (
              <span className="font-serif italic text-sm text-blue-800 font-bold bg-blue-50/20 w-full text-center py-2 select-none">
                {repLegal || "Assinatura Responsável"}
              </span>
            ) : (
              <span className="text-gray-400 text-xs flex items-center gap-1.5 select-none">
                <FileSignature className="h-4 w-4" /> Toque para Assinar Digitalmente
              </span>
            )}
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
            {dataTermo ? new Date(dataTermo).toLocaleDateString("pt-BR") : "Data de Assinatura"}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          id="export-pdf-anexo1"
          type="button"
          onClick={handleExport}
          className="py-2.5 px-5 text-sm bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-sm"
        >
          <Download className="h-4 w-4" />
          <span>Exportar Termo preenchido</span>
        </button>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// ANEXO 2 - FORMULÁRIO DE ACOMPANHAMENTO SEMESTRAL
// ----------------------------------------------------
function Anexo2Form({ onToast }: { onToast: (msg: string) => void }) {
  const [formData, setFormData] = useState<Record<string, string>>({
    clinica: 'Clínica de Multiterapias TEAmparo - Capim Macio',
    dataEntrada: '2026-06-16',
    beneficiario: 'Iran Santos de Araujo',
    cartaoUnimed: '062226848293992',
    idade: '7',
    cpf: '745.293.109-02',
    responsavel: 'Maria Aparecida Araujo',
    endereco: 'Av. Engenheiro Roberto Freire, 1024, Natal/RN',
    diagnostico: 'CID F84.0 - Transtorno do Espectro Autista com Nível 2 de Suporte (Ano do Diagnóstico: 2024)',
    agenda: 'Fonoaudiologia (Integração ABA): 4 horas semanais.\nTerapia Ocupacional (Integração Sensorial): 2 horas semanais.\nPsicologia Cognitivo-Comportamental: 2 horas semanais.',
    parecer: 'O menor demonstra evolução na atenção conjunta e engajamento social adequado. Houve decréscimo em comportamentos de recusas e agitações motoras a partir de novos métodos de rota sensorial implementados. Aponta-se excelente progresso do paciente na escola.',
    plano: 'Fonoaudiologia: Desenvolvimento da linguagem pragmática com vocalizações. Metas de 6 meses.\nTerapia Ocupacional: Regulação de stress tátil, equilíbrio dinâmico e treinos funcionais de AVD (autonomia em solo alimentícia).'
  });

  const handleInputChange = (field: string, val: string) => {
    setFormData({
      ...formData,
      [field]: val
    });
  };

  const prefillSample = () => {
    setFormData({
      clinica: 'Espaço Multiterapias Unimed Natal',
      dataEntrada: '2026-06-16',
      beneficiario: 'Mateus Santos Araujo',
      cartaoUnimed: '062334819383921',
      idade: '5',
      cpf: '439.102.930-11',
      responsavel: 'Iran S. Araujo',
      endereco: 'Rua das Neves, 321, Cidade Alta, Natal/RN',
      diagnostico: 'CID F84.0 - Autismo Clínico com Nível 1 de Suporte (Ano do Diagnóstico: 2023)',
      agenda: 'Psicologia ABA: 2h/semana (Seg 9h às 11h)\nFonoaudiologia (PECS): 2h/semana (Qui 10h às 12h)',
      parecer: 'A criança obteve avanços importantes na comunicação verbal e tolerância ao desescalonamento na escola. Houve excelente cooperatividade da família no treino parental com o preenchimento de mídias de acompanhamento domiciliar.',
      plano: 'Desenvolver linguagem receptiva e treino de transição de cenários. Reavaliação prevista em 6 meses com aplicação do M-CHAT.'
    });
    onToast("Formulário preenchido com dados de teste do TEAmparo!");
  };

  const handleExport = () => {
    const fieldsHtml = anexo2Schema.fields.map(f => `
      <div class="field-box">
        <div class="field-label">${f.label}</div>
        <div class="field-value">${formData[f.name] || 'Não informado'}</div>
      </div>
    `).join('');

    const textareasHtml = anexo2Schema.textareas.map(t => {
      const val = formData[t.id] || 'Não preenchido';
      return `
        <div style="margin-top: 15px;">
          <div class="text-block-title">${t.label}</div>
          <div class="text-block">${val}</div>
        </div>
      `;
    }).join('');

    const contentHtml = `
      <div class="header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=23005497&t=1781655811412" alt="Unimed Natal" style="height: 38px; width: auto; object-fit: contain; filter: drop-shadow(0px 1px 1px rgba(0,0,0,0.1));" />
        </div>
        <div class="header-title-container">
          <div class="header-project">PROGRAMA TEAMPARO</div>
          <div class="header-manual">Reavaliação Qualitativa Ordinária</div>
        </div>
      </div>

      <div class="doc-title">ANEXO 2 - FICHA DE ACOMPANHAMENTO TERAPÊUTICO SEMESTRAL (ANS / RDC 50)</div>
      
      <div class="grid">
        ${fieldsHtml}
      </div>

      <div style="margin-top: 10px;">
        ${textareasHtml}
      </div>

      <div class="signatures-area" style="margin-top: 40px; page-break-inside: avoid;">
        <div>
          <div style="height: 45px; border-bottom: 1px solid #495057; width: 80%; margin: 0 auto;"></div>
          <div style="text-align: center; padding-top: 6px; font-size: 11px; font-weight: 600; color: #495057;">
            Assinatura do Profissional Responsável / Terapeuta
          </div>
        </div>
        <div>
          <div style="height: 45px; border-bottom: 1px solid #495057; width: 80%; margin: 0 auto;"></div>
          <div style="text-align: center; padding-top: 6px; font-size: 11px; font-weight: 600; color: #495057;">
            Assinatura do Responsável Técnico de Clínica
          </div>
        </div>
      </div>
    `;

    const nameForFile = formData.beneficiario ? formData.beneficiario.replace(/\s+/g, '_') : 'beneficiario';
    printDocument("Anexo2_Acompanhamento_Semestral_" + nameForFile, contentHtml);
    onToast("Anexo 2 - Ficha de Acompanhamento Semestral exportada com sucesso em PDF!");
  };

  return (
    <div id="anexo2-panel" className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
        <div>
          <h3 className="text-emerald-950 font-bold text-lg font-sans flex items-center gap-2">
            <FileText className="h-5 w-5 text-emerald-800" />
            {anexo2Schema.title}
          </h3>
          <p className="text-emerald-800 text-xs mt-1">{anexo2Schema.subtitle}</p>
        </div>
        <button
          id="anexo2-prefill"
          type="button"
          onClick={prefillSample}
          className="py-2 px-3 text-xs bg-emerald-800 text-white rounded-lg font-bold hover:bg-emerald-900 transition-all flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Dados do TEAmparo</span>
        </button>
      </div>

      {/* Grid for parameters */}
      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide border-b border-gray-100 pb-1 flex items-center gap-1.5">
        <UserCheck className="h-4 w-4 text-emerald-800" />
        Dados Cadastrais do Beneficiário (Identificação Básica)
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {anexo2Schema.fields.map((f) => (
          <div id={`field-wrapper-${f.name}`} key={f.name} className="space-y-1.5 md:col-span-2">
            <label htmlFor={`anexo2-${f.name}`} className="block text-xs font-bold text-slate-700">{f.label}:</label>
            <input
              id={`anexo2-${f.name}`}
              type={f.type}
              className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-slate-800 font-semibold"
              value={formData[f.name] || ''}
              onChange={(e) => handleInputChange(f.name, e.target.value)}
              placeholder={f.placeholder}
            />
          </div>
        ))}
      </div>

      {/* Large fields area */}
      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide border-b border-gray-100 pt-2 pb-1 flex items-center gap-1.5">
        <FileSignature className="h-4 w-4 text-emerald-800" />
        Conteúdo de Diagnóstico e Pareceres Técnicos (Reavaliação 6 meses)
      </h4>

      <div className="space-y-4">
        {anexo2Schema.textareas.map((t) => (
          <div id={`textarea-wrapper-${t.id}`} key={t.id} className="space-y-2">
            <label htmlFor={`anexo2-ta-${t.id}`} className="block text-xs font-bold text-slate-800">{t.label}:</label>
            <textarea
              id={`anexo2-ta-${t.id}`}
              rows={3}
              value={formData[t.id] || ''}
              onChange={(e) => handleInputChange(t.id, e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 font-sans"
              placeholder={t.placeholder || (t.instructions ? 'Digite aqui as informações de acordo com as instruções...' : '')}
            />
            {t.instructions && (
              <span className="block text-[11px] text-gray-500 italic mt-0.5 leading-relaxed">{t.instructions}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          id="export-pdf-anexo2"
          type="button"
          onClick={handleExport}
          className="py-2.5 px-5 text-sm bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-sm"
        >
          <Download className="h-4 w-4" />
          <span>Exportar Formulário PDF</span>
        </button>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// ANEXO 3 - FOLHA DE FREQUÊNCIA DE ATENDIMENTO
// ----------------------------------------------------
interface FrequenciaRow {
  id: number;
  data: string;
  horarioInicio: string;
  horarioFim: string;
  sessoes: number;
  responsavelAssinou: boolean;
  profissionalAssinou: boolean;
}

function Anexo3Form({ onToast }: { onToast: (msg: string) => void }) {
  const [header, setHeader] = useState<Record<string, string>>({
    nomeClinica: 'Espaço de Multiterapias Unimed Natal',
    terapia: 'Fonoaudiologia (Linguagem)',
    paciente: 'Iran Santos de Araujo',
    carteira: '062226848293992',
    responsaveis: 'Maria Aparecida Araujo',
    telefone: '(84) 99882-1262',
    mesExecucao: 'Junho / 2026',
    localTerapia: 'Rua Apodi, Cidade Alta, Natal',
    profissionalRef: 'Talitha Almeida Fernandes - CRP 17/1981'
  });

  const [rows, setRows] = useState<FrequenciaRow[]>([
    { id: 1, data: '2026-06-03', horarioInicio: '08:00', horarioFim: '08:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true },
    { id: 2, data: '2026-06-05', horarioInicio: '08:00', horarioFim: '08:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true },
    { id: 3, data: '2026-06-10', horarioInicio: '08:00', horarioFim: '08:40', sessoes: 1, responsavelAssinou: true, profesionalAssinou: true } as unknown as FrequenciaRow,
    { id: 4, data: '2026-06-12', horarioInicio: '08:00', horarioFim: '08:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: false }
  ]);

  const handleHeaderChange = (field: string, val: string) => {
    setHeader({ ...header, [field]: val });
  };

  const handleAddRow = () => {
    const nextId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const todayStr = '2026-06-16';
    setRows([
      ...rows,
      {
        id: nextId,
        data: todayStr,
        horarioInicio: '14:00',
        horarioFim: '14:40',
        sessoes: 1,
        responsavelAssinou: false,
        profissionalAssinou: false
      }
    ]);
  };

  const handleRemoveRow = (id: number) => {
    setRows(rows.filter(r => r.id !== id));
  };

  const handleRowChange = (id: number, key: keyof FrequenciaRow, val: any) => {
    setRows(rows.map(r => r.id === id ? { ...r, [key]: val } : r));
  };

  const handlePrefill = () => {
    setHeader({
      nomeClinica: 'Clínica Integradora de Terapias Especiais',
      terapia: 'Terapia Ocupacional (Integração Sensorial)',
      paciente: 'Mateus Santos Araujo',
      carteira: '062110293021932',
      responsaveis: 'Iran S. Araujo',
      telefone: '(84) 99182-4439',
      mesExecucao: 'Junho / 2026',
      localTerapia: 'Unidade Capim Macio, Natal/RN',
      profissionalRef: 'Priscila Acsa - CREFITO 231969-F'
    });
    setRows([
      { id: 1, data: '2026-06-02', horarioInicio: '09:00', horarioFim: '09:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true },
      { id: 2, data: '2026-06-04', horarioInicio: '09:00', horarioFim: '09:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true },
      { id: 3, data: '2026-06-09', horarioInicio: '09:00', horarioFim: '09:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true },
      { id: 4, data: '2026-06-11', horarioInicio: '09:00', horarioFim: '09:40', sessoes: 1, responsavelAssinou: true, profissionalAssinou: true }
    ]);
    onToast("Frequência preenchida com dados reais de T.O.!");
  };

  const totalSessions = rows.reduce((acc, r) => acc + (Number(r.sessoes) || 0), 0);

  const handleExport = () => {
    const fieldsHtml = anexo3Schema.headerFields.map(f => `
      <div class="field-box">
        <div class="field-label">${f.label}</div>
        <div class="field-value">${header[f.name as keyof typeof header] || 'Não informado'}</div>
      </div>
    `).join('');

    const tableRowsHtml = rows.map((row, idx) => `
      <tr>
        <td style="text-align: center; font-size: 11px; font-weight: bold;">${idx + 1}</td>
        <td style="font-size: 11px; font-weight: bold;">${row.data ? new Date(row.data).toLocaleDateString("pt-BR") : 'Não informada'}</td>
        <td style="text-align: center; font-size: 11px;">${row.horarioInicio || '-'}</td>
        <td style="text-align: center; font-size: 11px;">${row.horarioFim || '-'}</td>
        <td style="text-align: center; font-weight: bold; color: #20563D; font-size: 11px;">${row.sessoes}</td>
        <td style="text-align: center;">
          ${row.responsavelAssinou 
            ? '<span class="badge">PRESENTE / ASSINADO</span>' 
            : '<span class="badge badge-red font-bold">NÃO ASSINADO</span>'}
        </td>
        <td style="text-align: center;">
          ${row.profissionalAssinou 
            ? '<span class="badge">VALIDADO</span>' 
            : '<span class="badge badge-red font-bold">Pendente</span>'}
        </td>
      </tr>
    `).join('');

    const contentHtml = `
      <div class="header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=23005497&t=1781655811412" alt="Unimed Natal" style="height: 38px; width: auto; object-fit: contain; filter: drop-shadow(0px 1px 1px rgba(0,0,0,0.1));" />
        </div>
        <div class="header-title-container">
          <div class="header-project">PROGRAMA TEAMPARO</div>
          <div class="header-manual">Controle Assistencial de Glosas</div>
        </div>
      </div>

      <div class="doc-title">ANEXO 3 - FOLHA DE FREQUÊNCIA DE ATENDIMENTO MANUAL EXTRAORDINÁRIO</div>
      
      <p style="font-size: 11px; line-height: 1.5; color: #c5221f; margin-bottom: 20px; background-color: #fdf6f6; border: 1px solid #f5c2c2; padding: 10px; border-radius: 4px; font-weight: 500;">
        <strong>Atenção:</strong> ${anexo3Schema.helpText}
      </p>

      <div class="grid" style="margin-bottom: 20px;">
        ${fieldsHtml}
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th style="width: 40px; text-align: center;">Item</th>
              <th style="width: 110px;">Data</th>
              <th style="width: 80px; text-align: center;">Início</th>
              <th style="width: 80px; text-align: center;">Fim</th>
              <th style="width: 70px; text-align: center;">Qtd Sessões</th>
              <th style="text-align: center;">Assinatura do Responsável</th>
              <th style="text-align: center;">Assinatura do Profissional</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml || '<tr><td colspan="7" style="text-align: center; color: #868e96; padding: 20px;">Nenhuma sessão de atendimento registrada nesta folha.</td></tr>'}
          </tbody>
        </table>
      </div>

      <div class="total-box font-sans">
        <span>Total de Sessões Faturadas / Validadas no Período:</span>
        <span>${totalSessions} ${totalSessions === 1 ? 'sessão' : 'sessões'}</span>
      </div>

      <div class="signatures-area" style="margin-top: 45px; page-break-inside: avoid;">
        <div>
          <div style="height: 40px; border-bottom: 1px solid #495057; width: 80%; margin: 0 auto;"></div>
          <div style="text-align: center; padding-top: 6px; font-size: 10.5px; font-weight: 600; color: #495057;">
            Assinatura do Responsável Legal do Beneficiário
          </div>
        </div>
        <div>
          <div style="height: 40px; border-bottom: 1px solid #495057; width: 80%; margin: 0 auto;"></div>
          <div style="text-align: center; padding-top: 6px; font-size: 10.5px; font-weight: 600; color: #495057;">
            Assinatura e Carimbo do Profissional de Saúde
          </div>
        </div>
      </div>
    `;

    const nameForFile = header.paciente ? header.paciente.replace(/\s+/g, '_') : 'paciente';
    printDocument("Anexo3_Folha_de_Frequencia_" + nameForFile, contentHtml);
    onToast(`Anexo 3 - Folha de Frequência exportada com ${totalSessions} sessões validadas!`);
  };

  return (
    <div id="anexo3-panel" className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
        <div>
          <h3 className="text-emerald-950 font-bold text-lg font-sans flex items-center gap-2">
            <ClipboardTextIcon className="h-5 w-5 text-emerald-800" />
            {anexo3Schema.title}
          </h3>
          <p className="text-emerald-800 text-xs mt-1">Controle Manual Exclusivo para Clínicas sem Biometria Facial Activa (Seção 4.12)</p>
        </div>
        <button
          id="anexo3-prefill"
          type="button"
          onClick={handlePrefill}
          className="py-2 px-3 text-xs bg-emerald-800 text-white rounded-lg font-bold hover:bg-emerald-900 transition-all flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Dados do TEAmparo</span>
        </button>
      </div>

      <div className="bg-yellow-50 p-3.5 rounded-xl text-xs text-yellow-800 border border-yellow-100 italic leading-relaxed">
        {anexo3Schema.helpText}
      </div>

      {/* Header parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/60 p-5 rounded-xl border border-gray-150">
        {anexo3Schema.headerFields.map((field) => (
          <div id={`hdr-wrapper-${field.name}`} key={field.name} className="space-y-1">
            <label htmlFor={`anexo3-hdr-${field.name}`} className="block text-[11px] font-bold text-slate-700">{field.label}:</label>
            <input
              id={`anexo3-hdr-${field.name}`}
              type="text"
              value={header[field.name] || ''}
              onChange={(e) => handleHeaderChange(field.name, e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg p-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
            />
          </div>
        ))}
      </div>

      {/* Attendance Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
          <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-emerald-800" />
            Grade Cronológica de Atendimentos do Mês
          </h4>
          <button
            id="anexo3-add-row"
            type="button"
            onClick={handleAddRow}
            className="py-1.5 px-3 text-xs bg-emerald-100 text-emerald-800 rounded-lg font-bold hover:bg-emerald-200 transition-all flex items-center gap-1"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Adicionar Sessão</span>
          </button>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-2xl shadow-sm">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-[11px] uppercase tracking-wider bg-slate-50 text-slate-600 border-b border-gray-200 font-bold">
              <tr>
                <th className="py-3 px-4">DATA / DIA</th>
                <th className="py-3 px-4">HORÁRIO (INÍCIO / FIM)</th>
                <th className="py-3 px-4 text-center">SESSÕES</th>
                <th className="py-3 px-4 text-center">ASS. RESPONSÁVEL</th>
                <th className="py-3 px-4 text-center">ASS. PROFISSIONAL</th>
                <th className="py-3 px-4 text-center">AÇÕES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150">
              {rows.map((row) => (
                <tr id={`freq-row-${row.id}`} key={row.id} className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-semibold text-slate-950 font-mono">
                    <input
                      id={`row-data-${row.id}`}
                      type="date"
                      value={row.data}
                      onChange={(e) => handleRowChange(row.id, 'data', e.target.value)}
                      className="bg-transparent text-xs w-28 outline-none font-bold text-slate-800"
                    />
                  </td>
                  <td className="py-2.5 px-4 font-mono">
                    <div className="flex items-center gap-1">
                      <input
                        id={`row-time-start-${row.id}`}
                        type="text"
                        value={row.horarioInicio}
                        onChange={(e) => handleRowChange(row.id, 'horarioInicio', e.target.value)}
                        className="bg-transparent text-xs w-10 text-center outline-none border border-gray-150 rounded px-1 text-slate-800 font-bold"
                      />
                      <span className="text-gray-400 font-normal">às</span>
                      <input
                        id={`row-time-end-${row.id}`}
                        type="text"
                        value={row.horarioFim}
                        onChange={(e) => handleRowChange(row.id, 'horarioFim', e.target.value)}
                        className="bg-transparent text-xs w-10 text-center outline-none border border-gray-150 rounded px-1 text-slate-800 font-bold"
                      />
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input
                      id={`row-qty-${row.id}`}
                      type="number"
                      min={1}
                      max={2}
                      value={row.sessoes}
                      onChange={(e) => handleRowChange(row.id, 'sessoes', Number(e.target.value))}
                      className="bg-transparent text-xs w-10 text-center outline-none border border-gray-150 rounded px-1 text-slate-800 font-extrabold"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input
                      id={`row-chk-resp-${row.id}`}
                      type="checkbox"
                      checked={row.responsavelAssinou}
                      onChange={(e) => handleRowChange(row.id, 'responsavelAssinou', e.target.checked)}
                      className="h-4 w-4 accent-emerald-800 rounded cursor-pointer"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <input
                      id={`row-chk-prof-${row.id}`}
                      type="checkbox"
                      checked={row.profissionalAssinou}
                      onChange={(e) => handleRowChange(row.id, 'profissionalAssinou', e.target.checked)}
                      className="h-4 w-4 accent-emerald-800 rounded cursor-pointer"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      id={`row-del-${row.id}`}
                      type="button"
                      onClick={() => handleRemoveRow(row.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sum of rows */}
        <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-slate-700 gap-2">
          <span>Total Geral de Sessões Validáveis na Folha de Frequência:</span>
          <span className="text-base font-extrabold text-emerald-800 font-mono bg-emerald-100/50 py-1.5 px-3 rounded-lg border border-emerald-100">
            {totalSessions} {totalSessions === 1 ? 'sessão faturada' : 'sessões faturadas'}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          id="export-pdf-anexo3"
          type="button"
          onClick={handleExport}
          className="py-2.5 px-5 text-sm bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-sm"
        >
          <Download className="h-4 w-4" />
          <span>Exportar Frequência preenchida</span>
        </button>
      </div>
    </div>
  );
}

// Simple fallback icon
function ClipboardTextIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.03 0 1.9.693 2.166 1.637m-5.8 0a1.114 1.114 0 0 0-1.09 1.097v.725h9.75v-.725c0-.612-.488-1.1-1.09-1.1m-9.75 0a2.25 2.25 0 0 0-2.25 2.25v13.5a2.25 2.25 0 0 0 2.25 2.25h12c1.243 0 2.25-1.007 2.25-2.25V5.25a2.25 2.25 0 0 0-2.25-2.25H11.5" />
    </svg>
  );
}
