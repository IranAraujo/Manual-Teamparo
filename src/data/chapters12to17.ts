import { Chapter } from '../types';

export const qualificationTable = {
  headers: ["Especialidade / Abordagem", "Critérios Mínimos e Documentação Exigida"],
  rows: [
    [
      "Fonoaudiologia com Linguagem",
      "Certificado de graduação, pós-graduação em linguagem + Certidão de regularidade do conselho; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades."
    ],
    [
      "Fonoaudiologia com PECS",
      "Certificado de graduação FONO; Curso em PECS nível I, com selo da PECS BRAZIL – CH 13 horas; Certidão de regularidade do conselho; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fonoaudiologia com PROMPT",
      "Certificado de graduação FONO; Workshop Introdutório do PROMPT (ofertado pelo PROMPT Institute); Certidão de regularidade do conselho; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fonoaudiologia com PADOVAN",
      "Certificado de graduação FONO; certidão de registro ativo; Módulos I, II, III, IV e V do curso do método Padovan. Em caso de módulos parciais, comprovar supervisão por terapeuta PADOVAN certificado completo; Regularidade no conselho e declaração de experiência."
    ],
    [
      "Terapia Ocupacional com IS (Integração Sensorial)",
      "Certificado de graduação TO; Curso introdutório/básico de Integração Sensorial com carga horária mínima de 100h + Certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Terapia Ocupacional - PediaSuit",
      "Certificado de graduação TO; Curso básico PediaSuit 32h + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Terapia Ocupacional - Therasuit",
      "Certificado de graduação TO; Curso básico Therasuit 40h + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Terapia Ocupacional - Bobath",
      "Certificado de graduação TO; Curso Básico de Bobath 285h + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Psicomotricidade",
      "Certificado de graduação na área da saúde + Pós-graduação em psicomotricidade + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Psicopedagogia",
      "Certificado de graduação em saúde/educação + pós-graduação em psicopedagogia + certidão de regularidade (se profissional da saúde); Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Psicologia TCC",
      "Diploma de graduação em psicologia; Pós-graduação em terapia cognitivo-comportamental + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "ABA (Supervisor)",
      "Certificado de graduação em saúde/educação; Mestrado em Análise do Comportamento + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Coordenador ABA (Analista)",
      "Certificado de graduação em saúde/educação; Cursos na área de ABA + Pós-graduação em Análise do Comportamento Aplicada + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Terapia Alimentar",
      "Diploma em Nutrição + Cursos na área de terapia alimentar e seletividade alimentar + certidão de regularidade do conselho de classe."
    ],
    [
      "AT ABA (Assistente Terapêutico)",
      "Declaração de matrícula em graduação na área da saúde ou educação; Curso de Aplicador ABA de no mínimo 40h."
    ],
    [
      "Denver (Supervisor)",
      "Certificado de graduação em saúde/educação + Curso avançado do ESDM (Mind Institute) + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Coordenador Denver",
      "Certificado de graduação em saúde/educação + Curso Introdutório do ESDM (Mind Institute - validade de 3 anos) + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "AT DENVER",
      "Declaração de matrícula em graduação na área da saúde ou educação; Curso de Aplicador Denver de no mínimo 40h."
    ],
    [
      "Musicoterapeuta",
      "Graduação na área da saúde e Pós-graduação em Musicoterapia + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fisioterapia Motora - TEA",
      "Graduação em fisioterapia + certidão de regularidade (CREFITO) + curso básico de manejo de comportamento com carga horária mínima de 40h; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fisioterapia - PediaSuit",
      "Graduação em fisioterapia + Curso básico PediaSuit 32h + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fisioterapia - Therasuit",
      "Graduação em fisioterapia + Curso básico Therasuit 40h + certidão de regularidade; Declaração de experiência profissional ou estágio supervisionado."
    ],
    [
      "Fisioterapia - Bobath",
      "Graduação em fisioterapia; Curso Básico de Bobath de 285h + certidão de regularidade; Declaração de experiência profissional ou de estágio supervisionado."
    ],
    [
      "DIR-Floortime",
      "Certificado de formação em DIR-Floortime (no mínimo nível 201 para ICDL ou nível 200 para Greenspan); Diploma de graduação em saúde; Certidão de regularidade vigente e declaração de experiência."
    ]
  ]
};

export const codeGlosaTable = [
  { code: "1008", description: "Assinatura divergente" },
  { code: "1010", description: "Assinatura do titular/responsável inexistente" },
  { code: "1211", description: "Assinatura / carimbo do credenciado inexistente" },
  { code: "1305", description: "Item pago em outra guia" },
  { code: "1313", description: "Guia com rasura" },
  { code: "1314", description: "Guia sem assinatura e /ou carimbo do credenciado" },
  { code: "1319", description: "Guia sem assinatura do assistido" },
  { code: "1408", description: "Conforme regras de parametrização interna, identificada a quantidade excedida de participação do profissional no dia" },
  { code: "1415", description: "Procedimento não autorizado para o beneficiário" },
  { code: "1417", description: "Solicitante não habilitado (profissional sem cadastro/ profissional não qualificado)" },
  { code: "1702", description: "Cobrança de procedimento em duplicidade" },
  { code: "1813", description: "Cobrança de procedimento sem justificativa para realização ou com justificativa insuficiente" },
  { code: "2501", description: "Procedimento em série inválido" },
  { code: "2505", description: "O código cobrado é diferente do código autorizado" },
  { code: "2506", description: "A quantidade de sessões cobradas é diferente da quantidade autorizada" },
  { code: "2511", description: "Ausência de evolução no prontuário médico do tratamento seriado realizado" },
  { code: "2513", description: "Cobrança de tratamento seriado sem justificativa clínica/técnica" },
  { code: "2514", description: "Serviço não contratado para o prestador" },
  { code: "2515", description: "Local de atendimento inadequado" },
  { code: "2516", description: "Quantidade cobrada diferente da realizada" },
  { code: "3084", description: "Relatório análise técnica sem carimbo/assinatura do prestador" },
  { code: "3034", description: "Justificativa tecnicamente não satisfatória" },
  { code: "3095", description: "Recurso de Glosa acatado" },
  { code: "3145", description: "Não autorizado por motivo técnico" },
  { code: "3161", description: "Prazo de envio fora do período contratual acordado entre as partes" },
  { code: "3168", description: "Assinatura digital invalida ou não enviada" },
  { code: "5050", description: "Valor informado invalido" },
  { code: "CM74", description: "Auditoria de conta NTE" },
  { code: "CM87", description: "Guia já apresentada" },
  { code: "CM89", description: "Guia sem execução cirúrgica" },
  { code: "CM97", description: "Item já apresentado" },
  { code: "CM100", description: "Cobrança de item sem registro de biometria facial" },
  { code: "CM103", description: "Quantidade excedida de participação do profissional" },
  { code: "CM107", description: "Execução com tempo insuficiente" },
  { code: "CM121", description: "Quantidade de sessões máxima excedida por dia" },
  { code: "CM122", description: "Quantidade de atendimentos por sessões excedida por dia" }
];

export const chapters12to17: Chapter[] = [
  {
    id: "chap-12",
    number: 12,
    title: "Requisitos para Qualificação Profissional",
    introduction: "A qualificação profissional é um elemento crítico de garantia de qualidade, pois assegura que as intervenções terapêuticas sejam realizadas por especialistas tecnicamente capacitados, com formação adequada e registros atualizados junto à operadora.",
    illustrationType: "qualification",
    imageSrc: "/illustrations/cap12.jpg",
    imageCaption: "Especialistas certificados e critérios mínimos de qualificação profissional.",
    subsections: [
      {
        id: "sub-12-1",
        title: "12.1 Sobre os Critérios Mínimos de Qualificação Profissional nas Terapias Especializadas",
        content: [
          "Para o credenciamento de profissionais e para a validação das atividades de faturamento, a operadora estabelece uma grade rigorosa de critérios de documentação obrigatória que deve ser mantida pelas clínicas. A equipe do prestador deve prontamente notificar qualquer alteração, inclusão ou exclusão de seu corpo técnico com imediata atualização cadastral."
        ]
      }
    ]
  },
  {
    id: "chap-13",
    number: 13,
    title: "Diretriz sobre Cobertura de Métodos e Abordagens",
    introduction: "Regula o escopo e coberturas de atendimento técnico especializado com base nas resoluções da Agência Nacional de Saúde Suplementar (ANS).",
    illustrationType: "coverage",
    imageSrc: "/illustrations/cap13.jpg",
    imageCaption: "Cobertura integrada de métodos e abordagens baseadas em evidências científicas.",
    subsections: [
      {
        id: "sub-13-1",
        title: "Resolução Normativa nº 539/2022 e Âmbito Assistencial",
        content: [
          "A regulação das terapias especializadas voltadas ao neurodesenvolvimento na Unimed Natal fundamenta-se estritamente nas melhores evidências científicas disponíveis e nas diretrizes normativas estabelecidas pela ANS, especialmente na Resolução Normativa nº 539/2022.",
          "Conforme disposto na RN nº 539/2022, que estabelece a referência básica para a cobertura assistencial mínima obrigatória dos planos privados, não há previsão de cobertura para atendimento terapêutico realizado fora de estabelecimentos de saúde. Dessa forma, a assistência é ofertada no âmbito clínico, por meio da rede especializada de clínicas credenciadas à Unimed Natal.",
          "Os resultados terapêuticos não decorrem de um único método isolado, mas sim da integração coordenada de diferentes estratégias (atividades comportamentais, fonoaudiológicas, T.O., etc.) adaptadas às necessidades do paciente.",
          "Tanto a Análise de Comportamento Aplicada (ABA) quanto o Modelo Denver apoiam que os pais e cuidadores atuem como co-terapeutas em seus ambientes cotidianos, sendo treinados formalmente por programas estruturados de orientação de pais clínicos, cujos resultados mostram reduções expressivas no estresse materno e melhorias na interação social do menor."
        ]
      }
    ]
  },
  {
    id: "chap-14",
    number: 14,
    title: "Sobre as Não Conformidades",
    introduction: "As não conformidades compreendem condutas, registros, omissões ou execuções físicas fora dos marcos técnicos, legais ou contratuais, expondo o paciente a riscos ou inviabilizando a auditoria.",
    illustrationType: "nonconformity",
    imageSrc: "/illustrations/cap14.jpg",
    imageCaption: "Auditoria de conformidade: rastreabilidade e integridade dos registros assistenciais.",
    subsections: [
      {
        id: "sub-14-1",
        title: "Impacto Regulatório e Administrativo",
        content: [
          "A detecção de não conformidades acarreta a aplicação de medidas educativas e corretivas, culminando na suspensão parcial ou total do faturamento das guias associadas (glosa total ou parcial), sem prejuízo de outras sanções contratuais e vistorias sanitárias."
        ]
      },
      {
        id: "sub-14-2",
        title: "14.1 Não Conformidades Mais Comuns",
        content: [
          "Estão classificadas em três macro-âmbitos de ocorrência clínica:"
        ],
        bullets: [
          "A. Registros Assistenciais e Documentais: Ausência de carimbo ou assinatura de assistente; Falta de assinatura digital ou manual de pais; Ausência de dados básicos no preenchimento de evoluções; Prontuários copiados e colados integralmente de forma repetida em datas diferentes; Inconsistência de horários e datas entre evolução clínica e frequência biométrica; Frequências físicas com rasuras ou uso de corretor; Uso inadequado de lápis grafite; Justificativas inválidas de falhas biométricas.",
          "B. Execução e Rastreabilidade do Cuidado: Terapias sem o checkout de comprovação biométrica; Sessões em finais de semana ou horários noturnos sem autorização prévia por escrito; Foto de biometria realizada fora do estabelecimento clínico; Sessões com durações menores que o acordado; Cobrança em duplicidade na mesma guia; Terapias não intensivas efetuadas de forma sequencial excessiva gerando sobrecarga; Frequências com assinaturas de profissionais distintos para um mesmo horário de atendimento; Frequência com assinatura preenchida fora do momento real do atendimento.",
          "C. Processo Assistencial e Terapêutico: Cobrança de modalidade de terapia individual executada de forma coletiva ou em grupo sem indicação expressa; Ausência do Plano Terapêutico Individualizado (PTI) atualizado a cada seis meses; Ausência ou recusa familiar de treinamento parental estruturado; Falta de relatórios de supervisão e coordenação clínica em terapias ABA/Denver; Ausência de aplicação periódica de escalas de desfechos."
        ]
      }
    ]
  },
  {
    id: "chap-15",
    number: 15,
    title: "Sobre os Processos de Glosas",
    introduction: "Instrui sobre os procedimentos regulatórios de recusa do faturamento de itens fora da conformidade contratual ou sem comprovação técnica.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap15.jpg",
    imageCaption: "Processos e modalidades de glosas: conciliação e liquidação financeira transparente.",
    subsections: [
      {
        id: "sub-15-1",
        title: "Modalidades de Glosas Operacionais",
        content: [
          "A glosa é definida como o não pagamento, no todo ou em parte, de procedimentos cobrados por prestadores que apresentem alguma desconformidade, inconsistência de registros ou infração de cláusula técnica.",
          "• Glosa Parcial: Aplica-se quando apenas um fragmento ou item da cobrança assistencial é recusado devido a uma inconsistência isolada específica, liberando o restante do faturamento em conformidade.",
          "• Glosa Total: Aplica-se em caso de ausência total de documentação comprobatória mínima obrigatória, fraude documentária, ausência completa de prontuário diário correspondente ou flagrantes falhas que invalidem a fidedignidade da prestação do serviço."
        ]
      }
    ]
  },
  {
    id: "chap-16",
    number: 16,
    title: "Codificações por Motivos de Glosas",
    introduction: "A Unimed Natal adota a codificação de glosas padronizada pela ANS por meio da Tabela 38 de Terminologia do padrão TISS.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap16.jpg",
    imageCaption: "Tabela 38 Padrão TISS / ANS: codificação estruturada de motivos de glosa.",
    subsections: [
      {
        id: "sub-16-1",
        title: "Macrocategorias de Glosas",
        content: [
          "As glosas estão divididas em três grandes categorias de processamento:",
          "• Glosas Administrativas: Inconsistências puramente cadastrais de digitação, prazos contratuais de entrega, dados incorretos da carteira do segurado, ou duplicidade documental simples do faturamento.",
          "• Glosas Técnicas: Vinculadas diretamente à conduta assistencial do profissional, ausência de evolução detalhada, recusa de metas de PTI, desobediência a horários permitidos, carimbo inexistente de terapeutas, ou inconsistência clínico-funcional constatada em auditoria em loco concorrente.",
          "• Glosas Lineares: Aplicadas no processamento final da cobrança de modo proporcional diante de faltas de parâmetros pactuados em regras administrativas e negociações gerais."
        ]
      }
    ]
  },
  {
    id: "chap-17",
    number: 17,
    title: "Processos de Contestação ou Recurso de Glosas",
    introduction: "Informa os parâmetros e prazos legais para que os prestadores exerçam o direito de defesa referente a faturamentos não acatados.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap17.jpg",
    imageCaption: "Processos de contestação e recurso de glosas com evidências técnicas fundamentadas.",
    subsections: [
      {
        id: "sub-17-1",
        title: "17.1 Prazos para Recurso de Glosa",
        content: [
          "Constitui o momento em que o clínico ou estabelecimento apresenta defesa fundamentada contra as glosas processadas:",
          "• Prestadores Credenciados: Os prazos para contestação seguem estritamente as regras de cronogramas e cláusulas estabelecidas no contrato de credenciamento ativo vigente.",
          "• Prestadores Não Credenciados (Liminares): O prazo limite regulatório estabelecido para a entrega formal do recurso de contestação é de no máximo 30 (trinta) dias corridos, contados ininterrompidamente a partir da data de liberação do pagamento da fatura associada pela operadora.",
          "Nota: O decurso do prazo sem manifestação ou envio de defesa formalizada pelo prestador implica na aceitação tácita automática da glosa aplicada, extinguindo o processo administrativo definitivamente."
        ]
      },
      {
        id: "sub-17-2",
        title: "17.2 Orientações Técnicas sobre o Recurso de Glosa",
        content: [
          "A contestação deve ser encorajada a vir instruída de documentação e evidências técnicas claras detalhando a inconsistência e contestando a recusa do faturamento:",
          "• Material comprobatório recomendado: Cópia autenticada das folhas de frequência, cópias de páginas certificadas do prontuário do paciente, pareceres clínicos circunstanciados dos terapeutas assistentes, relatórios diários de evolução e logs eletrônicos de faturamento.",
          "• Em caso de falhas geradas em biometrias por instabilidades sistêmicas ou estruturais locais de força maior, a clínica anexa notas oficiais de indisponibilidade de internet fornecidos pela operadora local de telecomunicação com indicação precisa de datas e horas ou laudos e certidões de quedas acentuadas de alimentação de energia emitidos pela concessionária COSERN."
        ]
      }
    ]
  }
];
