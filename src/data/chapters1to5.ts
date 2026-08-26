import { Chapter } from '../types';

export const directorateAndCredits = {
  title: "Diretoria Executiva e Elaboradores",
  management: [
    { role: "Diretor-Presidente", name: "Dr. Márcio Rêgo" },
    { role: "Vice-Diretora Presidente", name: "Dra. Carla Karini" },
    { role: "Diretora Técnica", name: "Dra. Maria Auxiliadora Rocha" },
    { role: "Diretor de Recursos Próprios", name: "Dr. Robinson Dias" },
    { role: "Superintendente de Provimentos de Saúde", name: "Dr. José Gurgel" },
    { role: "Assessora Médica de Terapias Especializadas para Neurodivergentes", name: "Dra. Camila Costa" },
    { role: "Gerência de Regulação", name: "Dra. Fátima Pontes" },
    { role: "Gerência do Núcleo de Terapias Especializadas para Neurodivergentes", name: "Herbert Alves" },
    { role: "Gerência Técnica em Terapias Especializadas | Recursos Próprios", name: "Angélica Medeiros" }
  ],
  authors: [
    { name: "Dra. Camila Costa", role: "Assessora Médica de Terapias Especializadas" },
    { name: "Dayanne Dantas", role: "Enfermeira Coren/RN: 286931" },
    { name: "Dayane Nunes", role: "Psicóloga CRP 17/6574" },
    { name: "Priscila Acsa", role: "Fisioterapeuta - CREFITO 231969 – F" },
    { name: "Marlon Madson", role: "Profissional de Educação Física - CREF 005127 – G/RN" },
    { name: "Nadja Luciana", role: "Fonoaudióloga - CRFa 8/11.878 - RN" },
    { name: "Talitha Almeida Fernandes de Souza", role: "Psicóloga - CRP 17/1981" }
  ],
  support: [
    "Edelviza Queiroz",
    "Selma Morais"
  ],
  supportGroups: [
    "Gestão de Terapias Especiais",
    "Núcleo de Cuidado Integrado",
    "Espaços de Multiterapias da Unimed Natal"
  ]
};

export const chapters1to5: Chapter[] = [
  {
    id: "chap-1",
    number: 1,
    title: "Sobre o Manual de Diretrizes e Boas Práticas",
    introduction: "O Manual de Boas Práticas para os Prestadores de Serviços de Terapias Especializadas atuantes na assistência de pessoas Neurodivergentes surgiu da necessidade de orientação aos profissionais e prestadores de serviços, quanto à padronização da qualidade assistencial que deve ser ofertada pela rede credenciada e não credenciada. Além disso, apresenta os principais pilares que fundamentam uma prática assistencial segura, ética, humanizada e baseada em evidências científicas, direcionadas à assistência de pessoas neurodivergentes.",
    illustrationType: "manual",
    imageSrc: "/illustrations/cap1.jpg",
    imageCaption: "Equipe multidisciplinar alinhando diretrizes e padrões de qualidade assistencial.",
    subsections: [
      {
        id: "sub-1-1",
        title: "1.1 Objetivo Geral",
        content: [
          "Definir padrões e diretrizes de boas práticas para os prestadores de serviços de terapias especializadas voltadas aos atendimentos de beneficiários neurodivergentes, visando desfechos clínicos efetivos e a qualificação contínua da assistência dos serviços prestados."
        ]
      },
      {
        id: "sub-1-2",
        title: "1.2 Objetivos Específicos",
        content: [
          "Os objetivos específicos do manual contemplam as seguintes frentes de atuação:"
        ],
        bullets: [
          "Estabelecer diretrizes relacionadas à estrutura física e à ambiência dos serviços de terapias especializadas;",
          "Estabelecer diretrizes técnicas, éticas e operacionais para garantir serviços humanizados, seguros e baseados em evidências científicas;",
          "Orientar aos prestadores de serviços as rotinas administrativas e dos processos de trabalho;",
          "Incentivar a melhoria contínua da qualidade dos serviços ofertados aos beneficiários neurodivergentes;",
          "Promover a adoção de práticas terapêuticas qualificadas e alinhadas às boas práticas assistenciais."
        ]
      }
    ]
  },
  {
    id: "chap-2",
    number: 2,
    title: "Sobre o Programa TEAmparo",
    introduction: "Considerando a necessidade de fortalecimento contínuo da qualidade assistencial na rede, especialmente diante da identificação de casos com evolução terapêutica limitada ou ausência de desfechos clínicos e funcionais consistentes, a Assessoria Médica e a Auditoria em Terapias Especializadas, em parceria com a Gerência de Terapias Especiais e a Gerência dos Espaços de Multiterapias da Unimed Natal, instituíram em outubro de 2025 o Projeto TEAMPARO, que iniciou-se com a realização de Rodas de Conversa e Escuta Qualificada com Famílias de beneficiários.",
    illustrationType: "teamparo",
    imageSrc: "/illustrations/cap2.jpg",
    imageCaption: "Rodas de conversa e acolhimento com famílias e equipe multiprofissional no Programa TEAmparo.",
    bullets: [
      "Na efetividade clínica e funcional das intervenções;",
      "Na sustentabilidade e continuidade do cuidado;",
      "Na qualificação da assistência especializada;",
      "Na racionalidade e otimização do uso dos recursos assistenciais;",
      "Na ampliação da adesão terapêutica e do engajamento familiar;",
      "Na promoção de melhores desfechos clínicos e funcionais a longo prazo."
    ],
    subsections: [
      {
        id: "sub-2-1",
        title: "2.1 Objetivo Geral do TEAmparo",
        content: [
          "Contribuir através da maior aproximação com os nossos beneficiários e seus familiares, para o mapeamento e o diagnóstico das necessidades relacionadas à assistência em terapias especializadas, estabelecendo parâmetros para a implementação de ações e projetos de prevenção e promoção em saúde, com foco no fortalecimento da qualidade assistencial e no desenvolvimento da autonomia funcional dos beneficiários."
        ]
      },
      {
        id: "sub-2-2",
        title: "2.2 Objetivos Específicos do TEAmparo",
        content: [
          "Os objetivos específicos do Programa abrangem:"
        ],
        bullets: [
          "Assegurar o cuidado pleno, humanizado e centrado na pessoa, promovendo o acesso equitativo e o desenvolvimento de ações de promoção da saúde, prevenção, tratamento e reabilitação em todas as esferas da atenção à saúde.",
          "Promover acolhimento e apoio às famílias atípicas, em espaços estruturados de conscientização, diálogo e escuta qualificada;",
          "Intermediar a comunicação entre as diferentes áreas da operadora, promovendo respostas institucionais às demandas apresentadas pelas famílias;",
          "Fomentar o diálogo interinstitucional e a integração entre os diferentes atores da sociedade civil;",
          "Impulsionar ações de Educação e Promoção em Saúde, voltadas à orientação familiar e ao fortalecimento de estratégias que favoreçam o monitoramento do progresso terapêutico;",
          "Incentivar a formação de comissões de pais nos serviços credenciados, fortalecendo a participação ativa das famílias;",
          "Impulsionar a utilização pelos prestadores da plataforma institucional da operadora focada na gestão, acompanhamento e avaliação de desfechos;",
          "Desenvolver o aplicativo digital (app TEA) voltado ao acompanhamento do percurso assistencial dos beneficiários;",
          "Fortalecer a Linha de Cuidado, através de um conjunto sistematizado de ações e serviços de saúde interligados;",
          "Fortalecer a auditoria em terapias especializadas para assegurar qualidade, efetividade, segurança e sustentabilidade;",
          "Incentivar modelos assistenciais em saúde que promovam autonomia funcional, inclusão social e qualidade de vida;",
          "Acompanhar os resultados/indicadores e impactos das ações desenvolvidas."
        ]
      },
      {
        id: "sub-2-3",
        title: "2.3 O Programa TEAmparo como pilar para fundamentação da Linha de Cuidado",
        content: [
          "A organização de uma Linha de Cuidado para crianças e jovens neurodivergentes constitui uma estratégia essencial para a qualificação da assistência. O Programa TEAMPARO configura-se como o principal eixo estruturante assistencial.",
          "A Linha de Cuidado fundamenta-se no modelo de atenção integral, contemplando desde as ações de vigilância do desenvolvimento neuropsicomotor até o acompanhamento longitudinal. Abrange crianças e adolescentes com diagnóstico de Transtorno do Espectro Autista (TEA), Transtorno do Déficit de Atenção e Hiperatividade (TDAH), transtornos do desenvolvimento da linguagem, deficiência intelectual, transtornos motores, atrasos globais do desenvolvimento, síndromes genéticas, prematuridade, intercorrências perinatais e gestações de alto risco.",
          "Componentes integrados da rede assistencial:",
          "• Atenção Primária à Saúde (APS): Principal porta de entrada do sistema, responsável pela vigilância, rastreamento precoce e coordenação inicial.",
          "• Atenção Especializada: Composta pela rede de clínicas e serviços multiprofissionais especializados, com elaboração do Projeto Terapêutico Singular (PTS) e execução das intervenções.",
          "• Atenção Hospitalar: Destinada ao suporte assistencial em situações de urgência, emergência e internação."
        ]
      },
      {
        id: "sub-2-4",
        title: "2.4 Metodologia",
        content: [
          "Fundamenta-se na promoção de espaços de escuta qualificada, orientação e articulação intersetorial. As rodas de conversa configuram-se como dispositivos coletivos de acolhimento, diálogo e compartilhamento de experiências conduzidos por profissionais da equipe técnica e da gestão assistencial."
        ]
      },
      {
        id: "sub-2-5",
        title: "2.5 Eixos/Projetos do Programa TEAmparo e Linha de Cuidado",
        content: [
          "O programa é operacionalizado através de três eixos estratégicos principais:"
        ],
        bullets: [
          "Eixo 1: TEAmparo Família - Objetivo de fortalecer a família como agente terapêutico ativo. Ações: Acolhimento, Educação em Saúde, capacitação e treinamento parental, orientações para manejo funcional domiciliar. Critérios de monitoramento: Adesão familiar ao plano, participação em atividades, aplicação de estratégias no domicílio, engajamento.",
          "Eixo 2: Monitoramento e Auditoria do Cuidado - Objetivo de promover o acompanhamento sistemático da efetividade assistencial e dos desfechos. Ações: Checklist de efetividade terapêutica, reavaliação multiprofissional semestral, monitoramento de indicadores. Critérios de monitoramento: Evolução funcional, cumprimento de metas, frequência e adesão, qualidade dos registros.",
          "Eixo 3: Cuidado Centrado no Beneficiário - Objetivo de garantir intervenções individualizadas, humanizadas e baseadas em evidências. Ações: Elaboração do Plano Terapêutico Individualizado (PTI), monitoramento de marcos do desenvolvimento, avaliação periódica. Critérios de monitoramento: Evolução funcional, aquisição de habilidades, redução de comportamentos disfuncionais, autonomia."
        ]
      }
    ]
  },
  {
    id: "chap-3",
    number: 3,
    title: "Sobre a Auditoria em Terapias para Neurodivergentes",
    introduction: "O auditor é o profissional responsável por garantir a conformidade de produtos e processos internos de uma organização, atestando sua eficácia por meio de análises e relatórios precisos. Seu papel exige habilidades de planejamento estratégico, conhecimento técnico robusto e comunicação efetiva e não violenta.",
    illustrationType: "auditor",
    imageSrc: "/illustrations/cap3.jpg",
    imageCaption: "Auditoria especializada em terapias: diálogo construtivo e garantia de conformidade técnica.",
    subsections: [
      {
        id: "sub-3-1",
        title: "3.1 Perfil do Auditor",
        content: [
          "Pré-requisitos Morais e Atributos Técnicos do Profissional Auditor:"
        ],
        bullets: [
          "Integridade: Executar os trabalhos com honestidade, diligência e responsabilidade, respeitando as leis e os códigos éticos.",
          "Objetividade: Não auditar prestadores ou atividades onde haja conflito de interesse. Auditar com base em teoria científica e normas administrativas.",
          "Orientação: Informar as não conformidades de forma clara, educacional, sem iniciar conflitos e estimulando o alinhamento de processos.",
          "Integração e Alinhamento: Em caso de dúvidas complexas, reavaliar o caso junto a especialistas do núcleo técnico da operadora.",
          "Harmonia: Atuar de maneira colaborativa, integrada e respeitosa, preservando o bom relacionamento profissional."
        ]
      },
      {
        id: "sub-3-2",
        title: "3.2 Atuação do Auditor em Terapias Especializadas",
        content: [
          "O auditor em Terapias Especializadas da Unimed Natal realiza a análise técnica e sistêmica de prontuários, evoluções clínicas, prescrições e folhas de frequência. Aplica checklists de avaliação presencial para monitorar a evolução clínico-funcional dos pacientes, promover a escuta de familiares e elaborar pareceres de faturamento e regulação, garantindo que o atendimento de fato gere valor terapêutico."
        ]
      },
      {
        id: "sub-3-3",
        title: "3.3 Tipos de Auditoria",
        content: [
          "A auditoria opera em quatro modalidades complementares:"
        ],
        bullets: [
          "Auditoria Preventiva (ou Prévia): Realizada antes da execução do procedimento para avaliar pertinência técnica, cobertura contratual e indicação clínica frente às diretrizes da ANS. Avalia laudos, relatórios, planos de tratamento e solicitações.",
          "Auditoria Concorrente: Realizada em tempo real enquanto o paciente está em tratamento. O auditor analisa prontuários, instalações e evoluções no local de atendimento, fazendo ajustes imediatos para garantir a segurança e eficiência do cuidado.",
          "Auditoria de Qualidade: Transversal e presente em todas as etapas, assegura o cumprimento de boas práticas clínicas, aplicação de checklists específicos e entrevistas presenciais com cuidadores para atestar a qualidade e segurança assistencial.",
          "Auditoria Retrospectiva (de contas): Realizada após a prestação dos serviços e fechamento das guias. Verifica a conformidade das assinaturas, dados das folhas de frequência, evoluções diárias e faturamento eletrônico final contra glosas."
        ]
      }
    ]
  },
  {
    id: "chap-4",
    number: 4,
    title: "Diretrizes Administrativas",
    introduction: "As Diretrizes Administrativas regem os parâmetros operacionais mínimos exigidos dos prestadores de serviços auditados, garantindo a rastreabilidade das informações e a conformidade regulatória junto à ANS.",
    illustrationType: "admin",
    imageSrc: "/illustrations/cap4.jpg",
    imageCaption: "Diretrizes administrativas, recepção acolhedora e controle de fluxo assistencial.",
    subsections: [
      {
        id: "sub-4-0",
        title: "Das Condições Organizacionais e de Gestão em Saúde",
        content: [
          "Os serviços especializados de saúde devem cumprir obrigatoriamente as seguintes condições:"
        ],
        bullets: [
          "Possuir regimento interno atualizado, descrevendo atividades técnicas, administrativas, responsabilidades e competências;",
          "Apresentar licença sanitária atualizada de acordo com a legislação local, afixada em local visível ao público;",
          "Estar devidamente inscrito e atualizado no CNES (Cadastro Nacional de Estabelecimentos de Saúde);",
          "Possuir Responsável Técnico (RT) registrado no conselho de classe e um substituto formalizado;",
          "Prover infraestrutura física, recursos humanos, materiais e equipamentos adequados e em conformidade com as normas sanitárias vigentes."
        ]
      },
      {
        id: "sub-4-1",
        title: "4.1 Da Gestão de Infraestrutura",
        content: [
          "• Projeto básico de arquitetura atualizado e aprovado pela Vigilância Sanitária e demais órgãos competentes.",
          "• Instalações prediais de água, esgoto, energia, climatização e combate a incêndios dentro das normas técnicas vigentes.",
          "• Ambientes limpos, seguros, confortáveis e sob manutenção corretiva e preventiva periódica documentada.",
          "• Higienização e limpeza dos reservatórios de água a cada seis meses com registro formal da execução."
        ]
      },
      {
        id: "sub-4-2",
        title: "4.2 Sobre a Biometria Facial",
        content: [
          "Uso de captura facial obrigatório para o checkout e controle de frequência. A biometria facial atua como autenticador de segurança.",
          "• Proteção Integral do Menor: Proibida realização de fotografias em situações que possam comprometer a dignidade, integridade ou segurança da criança. Não se aceitam fotos aleatórias que não identifiquem claramente o beneficiário (ex: parede ou objetos).",
          "• Registro de Falhas no Sistema: Em casos de instabilidade, os atendimentos prosseguem normalmente, registrando a frequência em papel e a evolução no prontuário.",
          "  - Falha da Operadora: Isento de glosa após análise da reclamação institucional e liberação de XML faturado sem a biometria.",
          "  - Falha da Clínica (internet local, energia): XML gerado com glosa CM100, cabendo recurso com documentação e evidências técnicas.",
          "• Regra de Justificativas Excepcionais: Se o checkout biométrico for impossível, o terapeuta insere justificativa específica. Cada profissional tem limite de até 10 justificativas manuais por mês, sujeitas à auditoria."
        ],
        callout: "Evidências para falha de biometria: Capturas de tela (prints) com erro, logs do aplicativo, chamados de suporte técnico, relatórios de estabilidade de internet, comprovantes de queda de energia da COSERN."
      },
      {
        id: "sub-4-3",
        title: "4.3 Sobre o Monitoramento por Câmeras de Segurança",
        content: [
          "Conforme a Lei Estadual nº 12.275 (18/07/2025) do Rio Grande do Norte, clínicas que atendam pessoas com deficiência devem manter câmeras de monitoramento nos ambientes de atendimento clinico, clínico-terapêutico e de reabilitação.",
          "• Restrição de Captação: Captar exclusivamente imagens, sendo TERMINANTEMENTE PROIBIDA a gravação de áudio em respeito ao sigilo profissional e LGPD.",
          "• A guarda das imagens é de responsabilidade única do prestador e as gravações devem ser mantidas de forma segura, com acesso restrito e pelo prazo mínimo legal, podendo a Unimed Natal solicitar as imagens em caso de auditorias e denúncias."
        ]
      },
      {
        id: "sub-4-4",
        title: "4.4 Sobre a Duração das Sessões",
        content: [
          "A duração contratual das sessões deve ser estritamente observada pelo prestador.",
          "• Tolerância máxima de atraso admitida é de até 25% da duração total da sessão, aplicável exclusivamente à primeira sessão de blocos consecutivos.",
          "• Exemplo Prático (Sessões Consecutivas ABA): Se o paciente realiza duas sessões de 60 minutos, a tolerância de atraso (até 15 minutos) só vale para a primeira sessão (que deve ter no mínimo 45 minutos efetivos). A segunda sessão deve ocorrer integralmente sem qualquer desconto de tempo e de modo pontual."
        ]
      },
      {
        id: "sub-4-5",
        title: "4.5 e 4.6 Sobre Antecipação e Reposição de Sessões",
        content: [
          "As reposições ocorrem em conformidade com as agendas, mas devem evitar a sobrecarga terapêutica que gere estresse e fadiga ao paciente.",
          "• Terapias Não Intensivas (Multiterapias): As reposições não podem ultrapassar o limite máximo de duas sessões consecutivas do mesmo atendimento por dia.",
          "• Terapias Intensivas (ABA, Denver, PediaSuit): Atenção redobrada à carga horária diária. Cargas de intervenção superiores a 4 horas por dia impactam de forma prejudicial e negativa os direitos da infância, como o repouso, a escolarização e o lazer."
        ]
      },
      {
        id: "sub-4-7",
        title: "4.7 Critérios de Auditoria para Sessões Sequenciais e Excedentes",
        content: [
          "• Limite operacional padrão: Máximo de até 2 sessões diárias por especialidade terapêutica (Psicologia, Fonoaudiologia, T.O., etc.).",
          "• Terapias Intensivas habituais: Limite de até 4 horas diárias de atendimento, exceto casos sob liminar judicial expressa ou acordos formais documentados.",
          "• Não serão faturados ou aceitos excedentes além do volume solicitado pelo médico e pré-autorizado pela operadora."
        ]
      },
      {
        id: "sub-4-8",
        title: "4.8 Realização de Terapias em Finais de Semana e Feriados",
        content: [
          "• O horário padrão para atendimentos é das 7h às 19h em dias úteis.",
          "• Restrição de Períodos Especiais: Não se autoriza atendimentos em horários noturnos tardios, madrugadas, sábados à tarde, domingos ou feriados, visando preservar a rotina infanto-juvenil do paciente. Casos excepcionais exigem prévia e expressa autorização técnica da operadora."
        ]
      },
      {
        id: "sub-4-9",
        title: "4.9 Execução das Terapias para Prestadores sem Biometria Facial",
        content: [
          "Devem realizar os atendimentos estritamente dentro do cronograma do serviço e horários autorizados, mantendo máxima transparência nos registros."
        ]
      },
      {
        id: "sub-4-10",
        title: "4.10 Acesso aos Documentos",
        content: [
          "Todos os registros e prontuários devem ser franqueados e disponibilizados para o auditor de imediato no momento da análise presencial. O envio posterior invalida a validação em tempo real."
        ]
      },
      {
        id: "sub-4-11",
        title: "4.11 Registros em Prontuário e Proibição de Uso de Grafite",
        content: [
          "• TERMINANTEMENTE PROIBIDO qualquer tipo de registro ou anotação realizado a lápis grafite em prontuários, folhas de frequência, evoluções ou fichas assistenciais.",
          "• Essa medida visa garantir a integridade permanente, a fé pública, a inviolabilidade e a confiabilidade legal e jurídica dos registros."
        ]
      },
      {
        id: "sub-4-12",
        title: "4.12 Sobre a Utilização da Folha de Frequência",
        content: [
          "Para prestadores sem biometria facial, a folha de frequência impressa é de preenchimento obrigatório e essencial. Normas de preenchimento:",
          "1. Uso de uma folha de frequência individual para cada especialidade ou modalidade terapêutica;",
          "2. Preenchimento completo do cabeçalho com nome do beneficiário, e se aplicável, nome da instituição escolar de destino e turno;",
          "3. Identificação e assinatura legível dos responsáveis por extenso. Parentes diferentes devem indicar vínculo (ex: João - Avô);",
          "4. Atendimentos ABA em ambiente escolar: Carimbo e assinatura do responsável pela escola ou relatório pedagógico oficial semestral integrado;",
          "5. Assinaturas de ATs sem conselho próprio devem indicar nome completo e CPF na folha de frequência;",
          "6. O coordenador clínico de ABA/Denver deve assinar e carimbar o rodapé das frequências;",
          "7. Assinatura e carimbo diário do profissional assistente ao término de cada atendimento. Proibido uso de assinaturas recortadas, coladas ou imagens digitalizadas."
        ]
      },
      {
        id: "sub-4-13",
        title: "4.13 Sobre o Preenchimento do Formulário de Auditoria Qualitativa",
        content: [
          "Com o Programa TEAmparo, implementaram-se dois acompanhamentos semestrais fundamentais no processo assistencial:",
          "• Checklist de Desfecho Clínico-Funcional: Aplicado presencialmente, avalia verbalmente e por observação os marcos de desenvolvimento nas áreas de comunicação, cognição, comportamento, motricidade e independência técnica de forma consolidada de acordo com as referências.",
          "• Formulário de Auditoria Qualitativa para Acompanhamento Terapêutico Semestral: Reúne o planejamento e dados diagnósticos, servindo para embasar a justificativa clínica de extensão ou ajuste de tratamentos.",
          "• Parâmetro de Supervisão (CASP 2024): Recomenda-se entre 1 (uma) e 2 (duas) horas de supervisão técnica direta/indireta para cada 10 horas de intervenções do AT aplicador, correspondendo a um patamar entre 10% e 20% do volume do plano."
        ]
      }
    ]
  },
  {
    id: "chap-5",
    number: 5,
    title: "Diretrizes Técnicas",
    introduction: "As diretrizes técnicas orientam o exercício científico, ético e legal da assistência multidisciplinar, determinando critérios para registros clínicos, segurança na estrutura física e recursos obrigatórios para o tratamento de neurodivergentes.",
    illustrationType: "technical",
    imageSrc: "/illustrations/cap5.jpg",
    imageCaption: "Sala especializada de Terapia Ocupacional e Integração Sensorial com infraestrutura de segurança.",
    subsections: [
      {
        id: "sub-5-1",
        title: "5.1 Do Prontuário em Saúde",
        content: [
          "Todo prontuário deve ser um registro contínuo, cronológico e fidedigno da assistência. Todas as reavaliações funcionais, evoluções diárias e planos de tratamento devem ser atualizados obrigatoriamente a cada 6 (seis) meses.",
          "• Prazos de Guarda dos Registros (CFM nº 1.821/2007 e Lei nº 13.787/2018): Prontuários físicos devem ser guardados por no mínimo 20 anos a contar do último atendimento. Prontuários eletrônicos digitais têm guarda de caráter PERMANENTE."
        ]
      },
      {
        id: "sub-5-2",
        title: "5.2 Da Anamnese e Avaliação Inicial",
        content: [
          "• Deve ser conduzida por equipe multiprofissional. O prontuário da anamnese deve estar finalizado, assinado e disponível em até 10 dias úteis após as primeiras sessões de avaliação do paciente."
        ]
      },
      {
        id: "sub-5-3",
        title: "5.3 Plano Terapêutico Individualizado (PTI)",
        content: [
          "• Vedado uso de modelos de textos replicados, genéricos ou colados. O PTI deve ser estritamente individual.",
          "• O PTI completo deve estar pronto e assinado em até 15 dias úteis do início do acompanhamento clínico do paciente.",
          "• Em terapias comportamentais (ABA/Denver), deve especificar detalhadamente os repertórios prévios, déficits primários, habilidades-alvo, critérios específicos de aquisição das metas, cronograma pedagógico escolar integrado e o plano de horas de supervisão.",
          "• A ciência por escrito e assinatura de concordância da família quanto ao PTI atualizado é um requisito de auditoria obrigatório."
        ]
      },
      {
        id: "sub-5-4",
        title: "5.4 Sobre o Registro das Evoluções no Prontuário",
        content: [
          "A evolução diária é de registro compulsório e deve obrigatoriamente seguir a seguinte estrutura de 6 tópicos técnicos:"
        ],
        bullets: [
          "1. Identificação do Atendimento: Data, horários de início e fim, profissionais responsáveis identificados, local e tempo real e efetivo da sessão.",
          "2. Descrição Objetiva da Intervenção: Detalhamento das atividades aplicadas, técnicas empregadas com base no PTI e adaptações curriculares.",
          "3. Resposta do Beneficiário: Engajamento social, atenção conjunta, resposta adaptativa, tolerância comportamental, respostas a estímulos e cooperatividade.",
          "4. Desempenho Funcional: Indicadores observáveis de habilidades obtidas, generalização e comportamentos novos retidos.",
          "5. Intercorrências: Registros de picos de estresse, desorganização sensorial, eventos médicos, recusas extremas ou crises com descalonamento.",
          "6. Registro de Orientações: Diretrizes e recomendações fornecidas aos pais por escrito para manejo diário e manutenção das metas no lar."
        ]
      },
      {
        id: "sub-5-5",
        title: "5.5 Elementos Técnico-Assistenciais nas Intervenções Comportamentais Intensivas",
        content: [
          "A documentação deve demonstrar a coleta diária de dados, métricas e gráficos de progresso. Gráficos isolados sem análise e carimbo técnico do terapeuta responsável não são válidos para faturamento.",
          "• Supervisor Clínico (ABPMC): Direção técnico-científica, condução de avaliações clínicas, design de procedimentos de contingência, treinamento e monitoramento do cumprimento das metas pelo aplicador.",
          "• Coordenador Clínico: Gestor operacional, responsável pela compilação de dados, monitoramento, interface direta com famílias e mediação escolar.",
          "• Aplicador ou Assistente Terapêutico (AT): Executa os programas de ensino direto recomendados na supervisão. Não tem competência nem autonomia clínica técnica para alterar objetivos, avaliar comportamento de forma isolada, ou prescrever treinos. Atividades de suporte à higiene e autocuidado (AVD) somente se previstas formalmente como metas pedagógicas de autonomia no PTI."
        ]
      },
      {
        id: "sub-5-6",
        title: "5.6 Sobre o Monitoramento do Cuidado e Reavaliações Periódicas",
        content: [
          "Devem ser conduzidas em intervalos padronizados de 3 a 6 meses. Servem de base regulatória para justificar a manutenção das terapias junto à auditoria, ou para fundamentar transições de alta com racionalidade clínica."
        ]
      },
      {
        id: "sub-5-7",
        title: "5.7 Segurança do Paciente e Critérios para Ambientes Terapêuticos",
        content: [
          "Conformidade estrita com as resoluções RDC nº 50/2002 e RDC nº 63/2011 da ANVISA. Pilares arquitetônicos e sensoriais obrigatórios:"
        ],
        bullets: [
          "Conforto Acústico: Isolamento acústico de portas, portas acústicas e painéis para anulação de ecos, ruídos de corredor e interferências;",
          "Previsibilidade Espacial e Setorização: Fluxos lineares bem definidos, separação clara das salas por especialidade e redução de distrações visuais;",
          "Espaços de Autorregulação: Áreas e cantos calmos dedicados à regulação comportamental e amortecimento tátil e sensorial em crises;",
          "Espaço de Espera e Recepção: Climatizado, mobiliário adequado infantil e adulto, livre de aglomerações e higienizado;",
          "Instalações Sanitárias: Banheiros infantis dimensionados para a faixa etária adaptada e banheiros PCDs em conformidade com a NBR 9050."
        ]
      },
      {
        id: "sub-5-10",
        title: "5.10 Recursos Terapêuticos e Equipamentos por Especialidade",
        content: [
          "A. Salas de Competências (Cognitivo/Socioemocional): Materiais lúdicos, brinquedos educativos e tatame de espessura de no mínimo 1 cm.",
          "B. Salas de Fisioterapia e Psicomotricidade: Barras paralelas para marcha, escadas terapêuticas adaptadas, bolas suíças Bobath, tatames contínuos de alta densidade (mínimo de 3,0 cm de espessura), pranchas e discos de equilíbrio dinâmico, esteiras ergonômicas, mini cama elástica de reabilitação e espelhos grandes.",
          "C. Salas de T.O. com Integração Sensorial: Área física livre entre 20m² e 30m² para acomodação segura de no máximo 2 terapeutas e seus pacientes em atendimento simultâneo. Pé direito mínimo de 2,80m livre para segurança dos balanços e suspensões.",
          "  - Piso do ginásio totalmente revestido de tatames antiderrapantes firmes de no mínimo 30 mm (3 cm); colchonetes técnicos de sobreposição de 3 cm de espessura em áreas de impacto se o piso original for fino.",
          "  - Estrutura de Suspensão: Trilhos e pontos de ancoragem fixados na laje de teto com mosquetões de alta resistência e conexões giratórias de 360º. PROIBIDO USO DE CORRENTES METÁLICAS EXPOSTAS (risco de fraturas, desgaste de metal e impacto cefálico).",
          "  - Equipamentos suspensos mínimos: No mínimo três tipos de balanço instalados (plataformas suspensas, redes de lycra, pneu, tubão rígido ou balanço tipo swing), devendo ter afastamento de no mínimo 1 metro de qualquer obstáculo físico (paredes, quinas).",
          "  - Equipamentos de solo: Almofadões técnicos, túneis flexíveis, barreiras, cordas e pranchas com peso.",
          "D. Gaiola de Habilidades para Métodos PediaSuit / TheraSuit: Exige sala ampla climatizada, piso emborrachado isolado e equipamentos especializados listados abaixo."
        ],
        table: {
          headers: ["Item / Recurso Obrigatório", "Quantidade Mínima Exigida"],
          rows: [
            ["Jogo de pesos variados", "01 jogo (6 unidades)"],
            ["Jogo de roldanas técnicas", "02 unidades"],
            ["Par de pegaduras", "01 par"],
            ["Cordas estilo rapel", "10 unidades"],
            ["Bungees (2 de 1,20m / 8 de 1m / 2 de 50cm)", "12 unidades"],
            ["Par de botas de couro legítimo", "01 par"],
            ["Cinto de couro (tamanhos variados)", "Conforme grade de atendimento"],
            ["Par de suportes para cotovelo / pedia tornozeleira", "01 par de cada"],
            ["Ganchos metálicos em S", "24 unidades"],
            ["Faixas de suspensão (tamanhos variados)", "12 unidades"],
            ["Cinto de oito pontos / Paraquedas técnico", "01 unidade de cada"]
          ]
        }
      }
    ]
  }
];
