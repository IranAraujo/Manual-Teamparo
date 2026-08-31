import { Chapter, TissGlosaCode } from '../types';

export const qualificationTable = {
  headers: ["Especialidade / Abordagem", "Critérios Mínimos e Documentos"],
  rows: [
    ["Psicologia (ABA / Denver / TCC)", "Diploma de graduação em Psicologia com registro ativo no CRP. Pós-graduação Lato Sensu ou especialização reconhecida na abordagem terapêutica, comprovação de horas de supervisão clínica."],
    ["Terapia Ocupacional (Integração Sensorial)", "Diploma de graduação em Terapia Ocupacional com registro ativo no CREFITO. Certificação internacional ou formação específica em Integração Sensorial de Ayres (mínimo de 60 horas práticas)."],
    ["Fonoaudiologia (Comunicação Aumentativa)", "Diploma de graduação em Fonoaudiologia com registro ativo no CRFa. Capacitação comprovada em sistemas de Comunicação Aumentativa e Alternativa (CAA/PECS) e motricidade orofacial."],
    ["Fisioterapia Neurofuncional / PediaSuit", "Diploma de graduação em Fisioterapia com registro ativo no CREFITO. Certificação oficial no método PediaSuit / TheraSuit e especialização em Fisioterapia Neurofuncional."],
    ["Psicopedagogia e Psicomotricidade", "Graduação na área de saúde ou educação com pós-graduação lato sensu reconhecida pelo MEC em Psicopedagogia / Psicomotricidade e registro na associação profissional correspondente."],
    ["Profissional de Educação Física Adaptada", "Diploma de graduação (Bacharelado ou Licenciatura Plena) com registro ativo no CREF e capacitação específica em atividade física adaptada e neurodesenvolvimento."],
    ["Atendente Terapêutico (AT) / Aplicador", "Ensino Superior completo ou em andamento em Psicologia, Pedagogia ou áreas afins, com curso de formação de Aplicador ABA (mínimo 40 horas) e atuação sob supervisão contínua documentada."]
  ]
};

export const codeGlosaTable: TissGlosaCode[] = [
  { code: "CM100", description: "Atendimento executado sem validação de biometria facial regulamentar" },
  { code: "1001", description: "Número da carteira de beneficiário inválido ou inexistente no cadastro" },
  { code: "1205", description: "Procedimento sem cobertura contratual ou sem autorização prévia válida" },
  { code: "1302", description: "Cobrança de procedimento em duplicidade na mesma guia de atendimento" },
  { code: "1410", description: "Ausência de evolução diária assinada e carimbada em prontuário de saúde" },
  { code: "1704", description: "Atendimento realizado fora do horário regulamentar (7h às 19h) sem autorização prévia" },
  { code: "1801", description: "Cobrança de modalidade individual executada coletivamente sem previsão no PTI" }
];

export const chapters12to17: Chapter[] = [
  {
    id: "chap-12",
    number: 12,
    title: "Do Faturamento",
    introduction: "O faturamento de serviços de saúde corresponde ao processo de consolidação, processamento, conferência e cobrança dos procedimentos realizados pelos prestadores credenciados e não credenciados (liminares), observando rigorosamente as normas da Agência Nacional de Saúde Suplementar (ANS), o padrão TISS e os acordos contratuais.",
    illustrationType: "admin",
    imageSrc: "/illustrations/cap12.jpg",
    imageCaption: "Fluxo de faturamento no padrão TISS/TUSS: envio de lotes XML e validação de guias.",
    subsections: [
      {
        id: "sub-12-1",
        title: "12.1 Regras Gerais de Faturamento e Padrão TISS",
        content: [
          "• Toda cobrança de terapias especializadas deve obedecer ao padrão TISS (Troca de Informação em Saúde Suplementar) da ANS, utilizando a terminologia TUSS oficial para identificação de procedimentos e codificações de desfecho.",
          "• Os lotes de faturamento devem ser encaminhados via arquivo eletrônico (XML) através do Portal de Prestadores da Unimed Natal dentro dos cronogramas e prazos previamente pactuados.",
          "• O faturamento deve estar rigorosamente respaldado por autorização prévia válida, emitida pela operadora ou em estrito cumprimento de decisão judicial/liminar vigente."
        ]
      },
      {
        id: "sub-12-2",
        title: "12.2 Consistência Documental e Faturamento Biométrico",
        content: [
          "• Para prestadores com a Biometria Facial implementada, a validação eletrônica de check-in e check-out é requisito indispensável para a liberação automática do faturamento sem glosas.",
          "• Em casos de contingência técnica (falha justificada do sistema biométrico), o faturamento deverá vir acompanhado de relatório circunstanciado de justificativa e documentação comprobatória correspondente.",
          "• Para prestadores sem biometria facial, é obrigatório o envio das folhas de frequência físicas originais ou digitalizadas com assinaturas legíveis, carimbos dos profissionais e assinaturas diárias dos responsáveis legais.",
          "• A apresentação tempestiva do Formulário de Acompanhamento Terapêutico Semestral e do PTI atualizado é pré-requisito para a continuidade e liquidação das faturas assistenciais."
        ]
      }
    ]
  },
  {
    id: "chap-13",
    number: 13,
    title: "Da Auditoria Analítica de Contas",
    introduction: "A auditoria analítica e retrospectiva de contas médicas e terapêuticas atua na verificação minuciosa da conformidade técnico-assistencial, documental e administrativa das contas apresentadas para pagamento.",
    illustrationType: "auditor",
    imageSrc: "/illustrations/cap13.jpg",
    imageCaption: "Conferência analítica de contas: cruzamento entre autorizações, prontuários e biometria.",
    subsections: [
      {
        id: "sub-13-1",
        title: "13.1 Metodologia de Análise de Contas",
        content: [
          "A equipe de auditoria de contas realiza o cruzamento sistemático entre:",
          "• Guias autorizadas versus procedimentos faturados no XML;",
          "• Registros de check-in e check-out biométrico versus horários informados nas cobranças;",
          "• Evoluções clínicas registradas em prontuário versus número de sessões faturadas;",
          "• Qualificação e regularidade do profissional executante perante o respectivo conselho de classe;",
          "• Cumprimento dos limites diários de carga horária e regras de sessões consecutivas/excedentes."
        ]
      }
    ]
  },
  {
    id: "chap-14",
    number: 14,
    title: "Das Não Conformidades Mais Frequentes",
    introduction: "A identificação de não conformidades visa orientar os prestadores na correção de processos internos, prevenindo glosas, sanções administrativas e garantindo a qualidade e a segurança do cuidado.",
    illustrationType: "nonconformity",
    imageSrc: "/illustrations/cap14.jpg",
    imageCaption: "Identificação e prevenção de não conformidades assistenciais, documentais e operacionais.",
    subsections: [
      {
        id: "sub-14-1",
        title: "14.1 Classificação das Não Conformidades Mais Comuns",
        content: [
          "Estão categorizadas em três macro-âmbitos de ocorrência:"
        ],
        bullets: [
          "A. Registros Assistenciais e Documentais: Ausência de carimbo ou número de conselho profissional nas evoluções; Falta de assinatura dos responsáveis legais nas folhas de frequência; Ausência de dados mínimos obrigatórios no preenchimento de evoluções; Prontuários com registros repetidos (cópia e cola) em datas diferentes; Inconsistência de horários entre evolução e biometria; Folhas de frequência com rasuras não justificadas ou uso de corretivo; Uso indevido de lápis grafite; Justificativas inválidas ou genéricas de falhas biométricas.",
          "B. Execução e Rastreabilidade do Cuidado: Terapias sem registro de check-out biométrico; Atendimentos em finais de semana, feriados ou horários noturnos sem autorização prévia formal; Foto biométrica capturada fora do estabelecimento clínico; Sessões com duração inferior ao tempo contratado; Cobrança em duplicidade na mesma guia; Terapias sequenciais excessivas gerando sobrecarga; Frequências com assinaturas de profissionais distintos para um mesmo horário; Assinaturas coletadas antecipadamente ou fora do momento real da sessão.",
          "C. Processo Assistencial e Terapêutico: Cobrança de terapia individual executada em grupo sem previsão no PTI; Ausência do Plano Terapêutico Individualizado (PTI) atualizado a cada seis meses; Ausência ou recusa de treinamento parental estruturado; Falta de relatórios de supervisão e coordenação clínica em terapias intensivas (ABA/Denver); Ausência de aplicação periódica de escalas de desfechos clínicos."
        ]
      }
    ]
  },
  {
    id: "chap-15",
    number: 15,
    title: "Sobre os Processos de Glosas",
    introduction: "A glosa é o cancelamento ou recusa de pagamento, total ou parcial, de itens de uma fatura de serviços de saúde que apresentem desconformidades técnicas, administrativas ou contratuais com as normas vigentes.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap15.jpg",
    imageCaption: "Modalidades de glosa: parcial e total com fundamentação técnica e regulatória.",
    subsections: [
      {
        id: "sub-15-1",
        title: "15.1 Modalidades de Glosas Operacionais",
        content: [
          "• Glosa Parcial: Aplica-se quando apenas um fragmento ou item da cobrança assistencial é recusado devido a uma inconsistência isolada específica (ex: sessão excedente, ausência pontual de registro), liberando o restante do faturamento em conformidade.",
          "• Glosa Total: Aplica-se em caso de ausência total de documentação comprobatória mínima obrigatória, fraude documental, ausência completa de prontuário diário correspondente ou flagrantes irregularidades que invalidem a fidedignidade da prestação do serviço."
        ]
      }
    ]
  },
  {
    id: "chap-16",
    number: 16,
    title: "Codificações por Motivos de Glosas",
    introduction: "A Unimed Natal adota a codificação padronizada pela ANS por meio da Tabela 38 de Terminologia de Glosas do padrão TISS, assegurando clareza e transparência no processo de faturamento.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap16.jpg",
    imageCaption: "Tabela 38 Padrão TISS / ANS: codificação estruturada de motivos de glosa.",
    subsections: [
      {
        id: "sub-16-1",
        title: "16.1 Macrocategorias de Glosas",
        content: [
          "As glosas estão estruturadas em três grandes categorias de processamento:",
          "• Glosas Administrativas: Inconsistências cadastrais, erros de digitação, prazos contratuais de entrega expirados, dados incorretos da carteira do segurado ou duplicidade documental simples do faturamento.",
          "• Glosas Técnicas: Vinculadas diretamente à conduta assistencial do profissional, ausência de evolução detalhada em prontuário, não atingimento de metas do PTI, desobediência a horários permitidos, falta de carimbo/registro profissional, ou inconsistência clínico-funcional constatada em auditoria in loco concorrente.",
          "• Glosas Lineares: Aplicadas no processamento final da cobrança de modo proporcional diante de faltas de parâmetros pactuados em regras administrativas e negociações gerais."
        ]
      }
    ]
  },
  {
    id: "chap-17",
    number: 17,
    title: "Processos de Contestação ou Recurso de Glosas",
    introduction: "Regulamenta os parâmetros, prazos legais e documentação necessária para que os prestadores exerçam o direito ao contraditório e ampla defesa referente a valores ou procedimentos não acatados no faturamento.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap17.jpg",
    imageCaption: "Processos de contestação e recurso de glosas com evidências técnicas fundamentadas.",
    subsections: [
      {
        id: "sub-17-1",
        title: "17.1 Prazos para Recurso de Glosa",
        content: [
          "• Prestadores Credenciados: Os prazos para contestação seguem estritamente as regras de cronogramas e cláusulas estabelecidas no contrato de credenciamento ativo vigente.",
          "• Prestadores Não Credenciados (Liminares): O prazo limite regulatório estabelecido para a entrega formal do recurso de contestação é de no máximo 30 (trinta) dias corridos, contados ininterrompidamente a partir da data de liberação do pagamento da fatura associada pela operadora.",
          "Nota: O decurso do prazo sem manifestação ou envio de defesa formalizada pelo prestador implica na aceitação tácita automática da glosa aplicada, extinguindo o processo administrativo definitivamente."
        ]
      },
      {
        id: "sub-17-2",
        title: "17.2 Orientações Técnicas sobre o Recurso de Glosa",
        content: [
          "A contestação deve ser formalizada através do Portal de Prestadores ou canal oficial indicado, instruída de documentação e evidências técnicas claras detalhando a inconsistência e fundamentando a revisão da recusa:",
          "• Material comprobatório recomendado: Cópia autenticada das folhas de frequência, cópias de páginas certificadas do prontuário do paciente, pareceres clínicos circunstanciados dos terapeutas assistentes, relatórios diários de evolução e logs eletrônicos de faturamento.",
          "• Em caso de falhas geradas em biometrias por instabilidades sistêmicas ou estruturais locais de força maior, a clínica anexa notas oficiais de indisponibilidade de internet fornecidos pela operadora local de telecomunicação com indicação precisa de datas e horas ou laudos e certidões de quedas acentuadas de alimentação de energia emitidos pela concessionária COSERN."
        ]
      }
    ]
  }
];
