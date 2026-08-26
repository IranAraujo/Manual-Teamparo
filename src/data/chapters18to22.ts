import { Chapter, RiskItem, RequirementItem } from '../types';

export const riskMatrix: RiskItem[] = [
  {
    risk: "Alta Rotatividade de Terapeutas (Turnover)",
    impact: "Ruptura do vínculo terapêutico, atraso na aplicação do PTI e atraso nas supervisões clínicas.",
    mitigation: "A clínica deve dispor de um plano de transição assistencial rápida. O novo terapeuta deve passar por integração imediata com a supervisão do caso clínico, e a Unimed Natal deve ser informada em até 5 dias úteis sobre a alteração do corpo técnico."
  },
  {
    risk: "Absenteísmo Recorrente do Paciente",
    impact: "Prejuízo ao desfecho clínico, ociosidade de agenda e distorção dos indicadores de efetividade.",
    mitigation: "Faltas injustificadas que ultrapassem 25% das sessões mensais programadas disparam o protocolo de busca ativa familiar. Caso persistam as ausências sem justificativa médica, a clínica deve emitir um relatório de não adesão e encaminhar o caso para a Gestão de Terapias Especiais (GTE) para reavaliação da intensidade do plano."
  },
  {
    risk: "Falhas Críticas no Registro Biométrico (Hardware/Software)",
    impact: "Geração massiva de glosas CM100 e sobrecarga do setor de recursos de glosa.",
    mitigation: "Manutenção preventiva de dispositivos móveis corporativos da clínica, treinamento de reciclagem bimestral para a equipe de recepção e terapeutas sobre o uso do aplicativo, e ativação imediata do fluxo de contingência documental."
  },
  {
    risk: "Intercorrências Clínicas ou Sensoriais Severas na Sessão",
    impact: "Interrupção abrupta da terapia, risco à integridade física e necessidade de suporte médico.",
    mitigation: "Acionamento imediato do Protocolo de Manejo Seguro de Crises, isolamento protetivo do paciente, notificação imediata aos responsáveis legais e registro compulsório do evento adverso em prontuário no mesmo dia da ocorrência."
  }
];

export const requirementsEvaluated: RequirementItem[] = [
  {
    title: "Canais de comunicação acessíveis para pessoas neurodivergentes?",
    importance: "A clínica deve promover uma comunicação acessível, acolhedora e eficiente, favorecendo a escuta ativa, o suporte contínuo e o fortalecimento do vínculo.",
    evidence: [
      "Canais de atendimento divulgados (telefone, WhatsApp, e-mail, redes sociais);",
      "Protocolos internos de comunicação com familiares;",
      "Materiais informativos com linguagem acessível organizados;",
      "Recursos de comunicação alternativa ou adaptada;",
      "Identificação visual padronizada da clínica;",
      "Uso de crachás ou uniformes de identificação pelos colaboradores;"
    ]
  },
  {
    title: "Acompanhamento da satisfação e gestão das manifestações?",
    importance: "O monitoramento contínuo contribui para a melhoria dos serviços prestados e para apoiar a tomada de decisão da gestão.",
    evidence: [
      "Pesquisas de satisfação aplicadas;",
      "Formulários físicos ou digitais de sugestões/reclamações;",
      "Relatórios de indicadores de tratamento das manifestações;",
      "Atas de reunião de equipe discutindo melhorias alcançadas."
    ]
  },
  {
    title: "Comunicação clara e adaptada, incluindo recursos alternativos?",
    importance: "Garante o acolhimento seguro. No TEA, adaptar a abordagem e usar comunicação visual/alternativa diminui barreiras de compreensão e ansiedade.",
    evidence: [
      "Materiais visuais de apoio (PECS, pranchas, pictogramas, rotinas visuais);",
      "Treinamentos da equipe sobre o manejo de pacientes com TEA;",
      "Anotações de estratégias de comunicação personalizadas em prontuário."
    ]
  },
  {
    title: "Fluxo institucional de notificação de violência ou violação de direitos (ECA)?",
    importance: "Fundamental para garantir a segurança integral do menor de idade e assegurar a rápida rede de proteção (Conselho Tutelar, Ministério Público, etc.).",
    evidence: [
      "Formulários padronizados de notificação interna;",
      "POP (Procedimento Operacional Padrão) para notificação de suspeitas;",
      "Registros (anonimizados) de encaminhamentos realizados ao Conselho Tutelar;"
    ]
  },
  {
    title: "Processo estruturado de acolhimento pós-diagnóstico?",
    importance: "O momento do diagnóstico das famílias é permeado por dúvidas e angústias. Oferecer suporte e caminhos estruturados previne o abandono do tratamento.",
    evidence: [
      "POP do fluxo de acolhimento familiar pós-diagnóstico;",
      "Cartilhas e folhetos educativos direcionados ao treinamento de pais;",
      "Agendas de grupos de apoio, rodas de conversa e registros de participação."
    ]
  },
  {
    title: "Processo estruturado para monitoramento da assiduidade e faltas?",
    importance: "A consistência nos atendimentos multiprofissionais dita os desfechos práticos do paciente. O monitoramento previne a evasão e perda das metas.",
    evidence: [
      "Termo de compromisso e assiduidade assinado pela família;",
      "Controle ativo de faltas em planilhas ou plataformas digitais;",
      "Registros de tentativas de contato em caso de faltas consecutivas;"
    ]
  },
  {
    title: "Processo estruturado para comunicação de incidentes aos responsáveis?",
    importance: "Promove máxima transparência, segurança clínica e responsabilidade ética e jurídica frente à gestão de riscos no setting.",
    evidence: [
      "POP de notificação e regulação de eventos e incidentes clínicos;",
      "Formulário ou ficha de notificação de eventos adversos assinada."
    ]
  },
  {
    title: "Disponibilidade de rede Wi-Fi visível para pacientes e acompanhantes?",
    importance: "Proporciona conforto básico de acolhimento aos pais nos períodos em que aguardam o checkout do menor na recepção.",
    evidence: [
      "Informações visíveis com dados de login (rede e senha) na recepção da clínica."
    ]
  },
  {
    title: "Conformidade e aplicação da LGPD na segurança dos dados?",
    importance: "Protege o sigilo legal e ético das informações sensíveis dos menores neurodivergentes de vazamentos negligentes.",
    evidence: [
      "Política de privacidade institucionalizada;",
      "Termos de Consentimento (TCLE) assinados pelos representantes legais da criança;",
      "POP de armazenamento físico/backup digital dos históricos assistenciais;",
      "Acesso aos computadores bloqueados por logins e credenciais individuais."
    ]
  },
  {
    title: "Salas de atendimento com isolamento acústico adequado?",
    importance: "Evita estressores auditivos desnecessários ao menor e previne desvios de atenção durante as intervenções práticas.",
    evidence: [
      "Divisórias espessas, forros e vedações de portas auditivas verificados in loco.",
      "Garantia de conversas confidenciais não audíveis do lado de fora dos consultórios."
    ]
  },
  {
    title: "A clínica disponibiliza banheiros adequados de apoio em acidentes?",
    importance: "Em tratamentos de crianças e neurodivergentes, acidentes higiênicos (como eliminação involuntária de fezes ou urina) exigem suporte higiênico rápido.",
    evidence: [
      "Banheiros e vestiários limpos e adaptados infantis;",
      "Fraldário equipado de uso livre e chuveiro técnico assistencial emergencial."
    ]
  },
  {
    title: "Dispõe de ambientes e recursos que facilitem a autorregulação do menor?",
    importance: "Fornece refúgios calmos integrados para o de-escalonamento sensorial sem uso de forças coercitivas em episódios dramáticos.",
    evidence: [
      "Cantos calmos ou salas de descompressão equipados com brinquedos calmantes.",
      "Luzes com potenciômetro dimerizável e abafadores acústicos."
    ]
  }
];

export const chapters18to22: ChannelContent[] = [
  {
    id: "chap-18",
    number: 18,
    title: "Acolhimento aos Beneficiários no Núcleo de Cuidado Integrado",
    introduction: "O Núcleo de Cuidado Integrado opera na Rua Apodi, nº 228, Cidade Alta, Natal/RN, gerenciando o atendimento especializado para beneficiários com classificação do CID F84 (Transtornos Globais do Desenvolvimento).",
    illustrationType: "reception",
    imageSrc: "/illustrations/cap18.jpg",
    imageCaption: "Acolhimento aos beneficiários no Núcleo de Cuidado Integrado (Rua Apodi, nº 228).",
    subsections: [
      {
        id: "sub-18-1",
        title: "18.1 Fluxo de Atendimento em Três Modalidades",
        content: [
          "O fluxo operacional assistencial do Núcleo apoia-se em três pilares funcionais:"
        ],
        bullets: [
          "Novos Entrantes: Inicia-se na entrega de laudos técnicos de base. A equipe agenda avaliação global onde efetua escuta qualificada dos pais, anamnese pediátrica detalhada e observação diagnóstica do desenvolvimento pela equipe multiprofissional. Conclui com parecer técnico e encaminhamento da guia.",
          "Beneficiários Recorrentes: Para pacientes já inseridos na rede externa que retornam ao Núcleo para monitoramento longitudinal. Se o usuário nunca foi matriciado pela equipe direta do núcleo, passa por acolhimento para revisão de metas de base; se já possui histórico, segue em acompanhamento planejado.",
          "Reavaliações Periódicas: Estudo comparativo e reavaliações do paciente ao longo de 3 a 6 meses de tratamento contra a linha de base inicial. São analisados os relatórios diários de evolução dos prestadores credenciados e fornecidos feedbacks objetivos com orientações atualizadas de manejo às famílias."
        ]
      }
    ]
  },
  {
    id: "chap-19",
    number: 19,
    title: "Avaliação Inicial das Requisições - Auditoria Prévia",
    introduction: "Define a jornada burocrática e documental necessária para a concessão segura das autorizações de faturamento das terapias multiprofissionais.",
    illustrationType: "admin",
    imageSrc: "/illustrations/cap19.jpg",
    imageCaption: "Avaliação inicial das requisições e canais de auditoria médica prévia.",
    subsections: [
      {
        id: "sub-19-1",
        title: "19.1 Jornada do Cliente e Canais de Autorização",
        content: [
          "• Solicitação Inicial: Após prescrição realizada pelo médico assistente, o beneficiário peticiona a liberação das terapias.",
          "• Canais de Entrada: Processa-se online via Portal Web, aplicativo Unimed Natal Cliente, ou balcão de atendimento presencial nos postos autorizados.",
          "• Documentação Obrigatória para Análise: Toda solicitação enviada à auditoria médica prévia deve vir acompanhada obrigatoriamente de laudo legível indicando:",
          "  1. Nome completo e data de nascimento do beneficiário;",
          "  2. Nomenclatura clara do conjunto de procedimentos terapêuticos solicitados com indicação de carga horária;",
          "  3. Diagnóstico do comportamento codificado (por CID-10 ou DSM-5);",
          "  4. Carimbo nítido indicando registro profissional do conselho médico e assinatura manuscrita ou digital válida do assistente solicitante."
        ]
      }
    ]
  },
  {
    id: "chap-20",
    number: 20,
    title: "Sobre a Biometria Facial",
    introduction: "A autenticação facial facial obrigatória garante a presença física conjunta no setting clínico e previne fraudes, estruturando a prestação idônea das terapias do neurodesenvolvimento.",
    illustrationType: "biometrics",
    imageSrc: "/illustrations/cap20.jpg",
    imageCaption: "Validação biométrica facial e protocolo de biometria especial (Lei Estadual nº 12.691/2026).",
    subsections: [
      {
        id: "sub-20-1",
        title: "Legislação e Acessibilidade (Lei Estadual nº 12.691/2026)",
        content: [
          "Em conformidade com as garantias de acessibilidade e leis do Rio Grande do Norte, a Unimed Natal reconhece que pessoas portadoras de autismo severo, comorbidades correlatas, Síndrome de Down ou outras neurodivergências específicas que apresentem severa hipersensibilidade sensorial ou grave sofrimento diante da exposição de captações fotográficas digitais têm assegurado o direito a vias alternativas inclusivas de verificação de frequência física manual.",
          "Para atender de maneira humanizada estes cenários sem interrupção terapêutica, desenvolveu-se o protocolo de **Biometria Especial** — uma funcionalidade de flexibilização de captura e regras de triagem manual realizada mediante requerimento formal do responsável e aprovação técnica do Núcleo."
        ]
      },
      {
        id: "sub-20-2",
        title: "20.1 Funcionamento Técnico do Processo Biométrico",
        content: [
          "• Check-in: No início de cada sessão assistencial de reabilitação, o profissional terapeuta localiza a guia e efetua a captura fotográfica conjunta dele e da face do menor assistido na recepção.",
          "• Check-out: Ao término efetivo das terapias, o profissional seleciona o comando 'Finalizar Sessão' no aplicativo corporativo da clínica, que aciona nova captura facial das partes interessadas para validação final do atendimento.",
          "• Justificativas de Inconsistência: Se ocorrer erro material de checkout biométrico que inviabilize a finalização eletrônica, o profissional tem teto de limite de até 10 inserções manuais de justificativas por mês no sistema faturador, que serão avaliadas de modo rigoroso pela auditoria técnica da operadora."
        ]
      },
      {
        id: "sub-20-5",
        title: "20.5 Funcionalidades Avançadas: Check-Out Emergencial",
        content: [
          "Implementado na versão 1.9.0 do sistema assistencial, serve para de-escalonar pendências residuais causadas por abandonos precoces, saídas de urgência médica ou esquecimento de checkouts pelo terapeuta.",
          "Ao tentar iniciar nova guia para outro paciente com o sistema indicando histórico aberto anterior, o faturador dispara o alerta:",
          "  *\"Você tem sessão em andamento. Deseja finalizar com glosa e iniciar uma nova sessão?\"*",
          "A seleção de 'Sim' opera a finalização motivada sob glosa da guia esquecida pendente e permite o início imediato do novo atendimento subsequente, garantindo proteção da dinâmica operacional e faturamento do próximo segurado."
        ]
      },
      {
        id: "sub-20-7",
        title: "20.7 Perguntas e Respostas (FAQ)",
        content: [
          "1. Qual a real necessidade de realizar biometria facial em crianças com necessidades especiais?",
          "R: A autenticação biométrica facial é o método mais transparente e robusto de proteção assistencial no Brasil. Ela assegura que o atendimento de fato ocorreu de modo presencial conjunto na data e horas registradas, combatendo de modo decisivo fraudes e gerando fidedignidade de faturamento para as famílias, além de resguardar o correto uso dos recursos do plano do menor.",
          "2. Se os pais recusarem o reconhecimento facial, a criança é desligada?",
          "R: A regulação biométrica possui previsão regulamentar e contratual para fins de auditoria de terapias especiais. Os benefícios sociais são evidentes. Contudo, em casos caracterizados de sofrimento sensorial agudo ou restrições amparadas na Lei nº 12.691/2026, rotas de check manual são concedidas mediante requerimento detalhado e autorização técnica prévia.",
          "3. Como serão tratados os dados biométricos recolhidos? Haverá compartilhamento?",
          "R: O processamento de dados biométricos obedece integralmente as normas federais e critérios de segurança previstos na LGPD. As fotografias captadas são inteiramente criptografadas na origem técnica do aplicativo e sob canais bloqueados e restritos. O uso é para a finalidade única e exclusiva de faturamento idôneo, controle assistencial e regulação de fraudes, sob severos termos de compliance e segurança."
        ]
      }
    ]
  },
  {
    id: "chap-21",
    number: 21,
    title: "Matriz de Riscos e Planos de Contingência",
    introduction: "Informa as diretrizes de proteção recomendadas para mitigar rupturas operacionais do atendimento clínico multiprofissional.",
    illustrationType: "risks",
    imageSrc: "/illustrations/cap21.jpg",
    imageCaption: "Matriz de riscos operacionais e planos de contingência técnica.",
    subsections: [
      {
        id: "sub-21-1",
        title: "21. Gestão de Riscos Operacionais em Clínicas",
        content: [
          "Todo prestador especializado, credenciado ou sob vias judiciais, deve estabelecer no âmbito de suas responsabilidades administrativas uma planilha operacional estruturada para atenuar as fraturas de fluxos, garantindo perenidade clínica."
        ]
      }
    ]
  },
  {
    id: "chap-22",
    number: 22,
    title: "Requisitos Avaliados na Visita de Qualificação do Prestador",
    introduction: "Regulamenta os parâmetros qualitativos vistoriados presencialmente pelas equipes da auditoria especializada de acordo com o Artigo 51 da RDC nº 63/2011 da ANVISA.",
    illustrationType: "checklist",
    imageSrc: "/illustrations/cap22.jpg",
    imageCaption: "Checklist de vistoria presencial de qualificação técnico-assistencial ANVISA.",
    subsections: [
      {
        id: "sub-22-1",
        title: "Garantia de Boas Práticas e Organização Documental",
        content: [
          "As auditorias presenciais buscam chancelar se o prestador credenciado possui fluxos organizados, planos de treinamento, segurança predial e rotinas escritas, promovendo qualificação da assistência."
        ]
      }
    ]
  }
];

interface ChannelContent {
  id: string;
  number: number;
  title: string;
  introduction: string;
  illustrationType: string;
  imageSrc?: string;
  imageCaption?: string;
  subsections: {
    id: string;
    title: string;
    content: string[];
    bullets?: string[];
  }[];
}
