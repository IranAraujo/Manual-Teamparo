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
    { role: "Assessora Médica de Terapias Especializadas para Neurodivergentes", name: "Dra. Iris Dheomar Silva De Lima" },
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
        title: "4.13 Sobre o Checklist Clínico-funcional e o Formulário de Auditoria Qualitativa – Acompanhamento Terapêutico Semestral",
        content: [
          "Com o Programa TEAmparo, identificou-se a necessidade de reestruturar a metodologia utilizada pela auditoria concorrente, que até então estava predominantemente centrada na análise documental dos processos assistenciais. As primeiras rodas de conversa realizadas com familiares de beneficiários evidenciaram a importância de ampliar o escopo da auditoria, incorporando não apenas a conformidade dos registros assistenciais, mas também a percepção das famílias e a avaliação dos resultados efetivamente alcançados pelas intervenções terapêuticas.",
          "A partir dessa demanda, foi desenvolvido um novo modelo de auditoria in loco, fundamentado na avaliação da efetividade assistencial e dos desfechos clínicos-funcionais dos beneficiários. Como resultado desse processo, foram criados dois instrumentos complementares: o Checklist Clínico-funcional e o Formulário de Auditoria Qualitativa para Acompanhamento Terapêutico Semestral.",
          "O Checklist Clínico-Funcional foi desenvolvido como uma ferramenta estratégica para o monitoramento contínuo dos resultados assistenciais em terapias especializadas. Sua construção fundamenta-se nos princípios do desenvolvimento infantil e nos marcos do desenvolvimento amplamente validados pela literatura científica, contemplando domínios essenciais como comunicação, interação social, cognição, motricidade, comportamento adaptativo e autonomia.",
          "O instrumento é aplicado durante a auditoria in loco e preenchido pelos auditores a partir das informações fornecidas pelos familiares ou responsáveis pelo beneficiário, reconhecendo a família como protagonista no acompanhamento do desenvolvimento e das mudanças observadas em seu cotidiano.",
          "Complementando essa avaliação, o Formulário de Auditoria Qualitativa para Acompanhamento Terapêutico Semestral (anexo 2) foi concebido como um instrumento de consolidação das informações clínicas e assistenciais necessárias à análise da pertinência e da continuidade do cuidado.",
          "O formulário reúne dados referentes ao diagnóstico, nível de suporte ou complexidade, agenda terapêutica, evolução clínica, plano terapêutico e identificação do profissional responsável, possibilitando uma visão ampliada do contexto assistencial do beneficiário.",
          "Orientações sobre o preenchimento do Formulário de Auditoria Qualitativa:",
          "• Parecer – Evolução Clínica do Paciente: Este campo deverá apresentar uma síntese técnica da evolução observada durante o período. A descrição deve contemplar, sempre que possível: evolução funcional, habilidades desenvolvidas, objetivos alcançados, dificuldades persistentes, barreiras identificadas, adesão familiar, comportamento durante as sessões. Evitar descrições genéricas como: 'Paciente evoluindo.', 'Continua em tratamento.', 'Conduta Mantida.' A evolução deverá ser baseada em evidências clínicas e registros assistenciais.",
          "• Plano Terapêutico do Paciente: Descrever o plano terapêutico vigente contendo: objetivos gerais, objetivos específicos, habilidades que estão sendo trabalhadas, estratégias terapêuticas utilizadas, critérios de evolução, metas previstas para o próximo período de acompanhamento."
        ]
      }
    ]
  },
  {
    id: "chap-5",
    number: 5,
    title: "Diretrizes Técnicas",
    introduction: "As Diretrizes e Normas técnicas deste Manual são fundamentadas em diretrizes científicas atualizadas, legislações vigentes, resoluções dos respectivos conselhos profissionais, literatura especializada e princípios éticos que regem a prática das terapias especializadas voltadas às pessoas neurodivergentes.",
    illustrationType: "technical",
    imageSrc: "/illustrations/cap5.jpg",
    imageCaption: "Sala especializada de Terapia Ocupacional e Integração Sensorial com infraestrutura de segurança.",
    subsections: [
      {
        id: "sub-5-1",
        title: "5.1 Do Prontuário em Saúde",
        content: [
          "O prontuário de saúde constitui documento técnico-assistencial essencial, destinado ao registro sistemático, contínuo, cronológico e integrado das informações clínicas, terapêuticas e assistenciais relacionadas ao cuidado do beneficiário ao longo de sua trajetória de acompanhamento.",
          "No contexto do acompanhamento de pessoas neurodivergentes, o prontuário deve contemplar informações atualizadas e funcionalmente relevantes, incluindo anamnese, avaliações iniciais e periódicas, diagnósticos e/ou hipóteses diagnósticas, plano terapêutico individualizado, evoluções terapêuticas, registros das intervenções executadas, supervisões clínicas, indicadores de desempenho, relatórios de reavaliação funcional e demais documentos pertinentes ao acompanhamento multiprofissional, com o devido respaldo ético dos Conselhos de Classe.",
          "Todos os registros em prontuário devem conter a identificação do profissional responsável, incluindo nome completo, categoria profissional, número de inscrição no respectivo conselho de classe, data e horário do registro, assegurando autoria, responsabilização técnica e rastreabilidade das informações assistenciais.",
          "Destaca-se que, para fins de acompanhamento assistencial, monitoramento clínico e conformidade técnico-regulatória, a operadora de saúde estabelece que as reavaliações funcionais, os planos terapêuticos individualizados e seus respectivos relatórios sejam atualizados em periodicidade de até 06 (seis) meses, conforme indicação clínica e necessidade assistencial identificada pela equipe responsável.",
          "Sobre o período de guarda dos registros realizados nos prontuários:",
          "• Resolução CFM nº 1.821/2007: Estabelece o prazo mínimo de guarda de 20 anos para prontuários físicos em papel (contados do último registro) e guarda permanente para prontuários digitalizados/eletrônicos.",
          "• Como diretriz institucional, a guarda dos prontuários físicos e eletrônicos deverá respeitar o prazo mínimo de 20 (vinte) anos contados do último registro assistencial, observando-se requisitos de sigilo, rastreabilidade, integridade da informação e segurança dos dados armazenados."
        ]
      },
      {
        id: "sub-5-2",
        title: "5.2 Da Anamnese e Avaliação Inicial",
        content: [
          "A anamnese constitui um dos pilares mais importantes do processo avaliativo e assistencial, especialmente em condições do neurodesenvolvimento, pois é um instrumento que não se limita à coleta de informações descritivas, mas representa a construção inicial do raciocínio clínico.",
          "A avaliação inicial possibilita uma análise global das dimensões biológicas, funcionais, cognitivas, emocionais, comportamentais e sociais, respeitando a singularidade do beneficiário. A partir dos dados coletados, é possível estabelecer metas terapêuticas individualizadas, funcionais e mensuráveis.",
          "Recomenda-se que o prestador realize a anamnese multiprofissional sempre que um novo paciente inicie tratamento na clínica como um passo inicial. Para fins de documentação, esse registro da anamnese deve estar finalizado e disponível para avaliação da auditoria em no máximo 10 (dez) dias úteis após o início das sessões do beneficiário na clínica."
        ]
      },
      {
        id: "sub-5-3",
        title: "5.3 Plano Terapêutico Individualizado (PTI)",
        content: [
          "Partindo-se de uma anamnese e avaliação bem estruturadas, há sustentação para a elaboração do Plano Terapêutico Individualizado (PTI), instrumento fundamental para garantir objetivos terapêuticos coerentes, mensuráveis e alinhados às reais necessidades do beneficiário e de sua família.",
          "O PTI deve ser elaborado de forma individualizada, não sendo recomendada a utilização de modelos genéricos ou reproduzidos integralmente entre pacientes.",
          "Recomenda-se que o prestador realize o Plano Terapêutico Individualizado logo após a avaliação multiprofissional inicial. Para fins de documentação e acompanhamento assistencial, o PTI deve estar finalizado e disponível para análise da auditoria em até 15 (quinze) dias úteis após o início dos atendimentos do beneficiário na clínica.",
          "O documento deve conter, no mínimo: a descrição das demandas identificadas na avaliação, os objetivos terapêuticos gerais e específicos, as metas a serem alcançadas, os indicadores de acompanhamento da evolução, as estratégias de intervenção propostas, a frequência dos atendimentos e os profissionais responsáveis pela execução e supervisão do plano terapêutico.",
          "Nos casos de intervenções baseadas em ABA e no Modelo Denver, o PTI deverá contemplar também a descrição dos repertórios avaliados, déficits e habilidades-alvo identificados, objetivos terapêuticos mensuráveis, critérios de aquisição e domínio das habilidades, currículo de ensino, programas de intervenção, indicadores de desempenho, estratégias terapêuticas utilizadas, métricas de acompanhamento da evolução clínica e funcional, bem como o planejamento de supervisões técnicas e orientações parentais.",
          "O PTI deverá ser reavaliado e atualizado, no mínimo, a cada 6 (seis) meses ou em prazo inferior, sempre que houver mudanças significativas. A ciência da família quanto ao plano terapêutico e suas atualizações deve estar devidamente registrada em prontuário."
        ]
      },
      {
        id: "sub-5-4",
        title: "5.4 Sobre o Registro das Evoluções em Prontuário",
        content: [
          "A evolução terapêutica constitui registro técnico-assistencial obrigatório e deve refletir, de forma clara, objetiva e cronológica, a prestação do cuidado ao beneficiário, garantindo rastreabilidade clínica, continuidade assistencial e conformidade com as normas éticas e regulamentares dos respectivos conselhos profissionais.",
          "Devem constar, minimamente, os seguintes elementos:"
        ],
        bullets: [
          "1. Identificação do atendimento: Data e horário da sessão; Profissional responsável (nome, categoria profissional, número do registro de classe, uso de carimbo); Local de realização (clínica, domiciliar, escolar); Duração da sessão (tempo efetivo de intervenção).",
          "2. Descrição objetiva da intervenção realizada: Atividades terapêuticas executadas na sessão; Recursos/materiais utilizados; Técnicas ou abordagens utilizadas; Estratégias específicas aplicadas conforme o PTI; Adaptações realizadas; Participação do beneficiário.",
          "3. Resposta do beneficiário à intervenção: Desempenho durante a sessão (atenção, engajamento, tolerância); Respostas comportamentais observadas (adequadas e/ou disfuncionais); Reações emocionais e sensoriais relevantes; Grau de adesão; Necessidade de mediação ou suporte adicional.",
          "4. Desempenho funcional na sessão: Indicadores observáveis de aprendizagem; Aquisição, manutenção ou generalização de habilidades; Evolução em relação a sessões anteriores; Evidências de progresso ou estagnação funcional.",
          "5. Intercorrências e fatores influenciadores: Eventos comportamentais relevantes; Fatores ambientais que impactaram o atendimento; Ausências de resposta, desorganização comportamental ou crises; Condições clínicas ou contextuais que interferiram na sessão.",
          "6. Registro de orientações: Orientações fornecidas à família; Estratégias para continuidade domiciliar ou escolar; Recomendações de manejo comportamental."
        ]
      },
      {
        id: "sub-5-5",
        title: "5.5 Elementos Técnico-Assistenciais e Evidências de Qualidade nas Intervenções Comportamentais Intensivas",
        content: [
          "O registro sistemático de variáveis observáveis e mensuráveis constitui um dos principais indicadores da qualidade das intervenções comportamentais. Os dados coletados devem estar diretamente relacionados aos objetivos estabelecidos no PTI e ao currículo de ensino vigente.",
          "A documentação assistencial deve evidenciar a coleta diária dos programas aplicados, indicadores e gráficos evolutivos. A apresentação isolada de gráficos ou indicadores não é suficiente; devem estar acompanhados de análise clínica qualificada.",
          "Supervisão Clínica e Validação Técnico-Assistencial: Conforme as diretrizes da CASP (2024), recomenda-se, como parâmetro geral, entre uma e duas horas de supervisão para cada dez horas de intervenção direta (10% a 20% da carga horária assistencial). Compete ao Supervisor estabelecer e revisar objetivos, conduzir avaliações comportamentais, desenvolver procedimentos individualizados, treinar e avaliar familiares e profissionais, e monitorar a integridade das intervenções.",
          "Coordenação Clínica: Atua no monitoramento operacional do caso, na comunicação com a família e na integração das ações nos diferentes ambientes.",
          "Aplicador ou Assistente Terapêutico (AT): Executa os programas de ensino sob supervisão contínua. Conforme a ABPMC, não possui autonomia para realizar avaliações, elaborar planos terapêuticos ou tomar decisões clínicas de forma independente. Exerce função exclusivamente técnico-assistencial, não se caracterizando como cuidador, acompanhante social ou empregado doméstico. Atividades de AVDs somente quando previstas no PTI como objetivos de ensino de autonomia."
        ]
      },
      {
        id: "sub-5-6",
        title: "5.6 Sobre o Monitoramento do Cuidado e as Reavaliações Periódicas",
        content: [
          "Os dados da avaliação inicial funcionam como linha de base para comparar resultados, justificar ajustes e demonstrar efetividade clínica.",
          "Recomenda-se que o prestador realize reavaliações periódicas no mínimo de 3 a 6 meses ou sempre que julgar necessário, a fim de ajustar o plano terapêutico individualizado com as prioridades elencadas conjuntamente com a equipe de terapeutas e família, sempre também pontuando sobre a gestão das expectativas.",
          "A reavaliação contínua fortalece a segurança do paciente, assegurando que as condutas adotadas permaneçam adequadas ao seu estado atual e fornecendo evidências documentais da necessidade de continuidade, ampliação, redução ou alta terapêutica."
        ]
      },
      {
        id: "sub-5-7",
        title: "5.7 Da Segurança do Paciente",
        content: [
          "O serviço de saúde deve estabelecer estratégias e ações voltadas para Segurança do Paciente, tais como:"
        ],
        bullets: [
          "Identificação correta do beneficiário em todos os atendimentos;",
          "Segurança física dos ambientes terapêuticos;",
          "Controle de riscos ambientais e prevenção de acidentes;",
          "Adequação de mobiliários, brinquedos e recursos terapêuticos;",
          "Plano de gerenciamento de riscos assistenciais;",
          "Protocolos para manejo de crises comportamentais e intercorrências;",
          "Capacitação da equipe em segurança, primeiros socorros e manejo seguro;",
          "Comunicação efetiva entre profissionais, famílias e rede de cuidado;",
          "Registro adequado e rastreabilidade das informações em prontuário;",
          "Proteção da privacidade, confidencialidade e ética assistencial;",
          "Notificação, análise e monitoramento de incidentes e eventos adversos;",
          "Acessibilidade e adequação sensorial dos ambientes;",
          "Continuidade e coordenação do cuidado interdisciplinar."
        ]
      },
      {
        id: "sub-5-8",
        title: "5.8 Critérios Fundamentais para Ambientes Terapêuticos",
        content: [
          "Conforme as diretrizes da NBR 9050, RDC nº 50/2002 e RDC nº 63/2011 da ANVISA e Lei Brasileira de Inclusão (Lei nº 13.146/2015), os serviços devem atender aos seguintes critérios estruturais e de ambiência:"
        ],
        bullets: [
          "Conforto Acústico: Espaços planejados para minimizar ruídos excessivos e sons inesperados, favorecendo a regulação sensorial.",
          "Organização e Previsibilidade Espacial: Disposição física seguindo lógica clara e consistente dos fluxos de circulação e rotinas.",
          "Espaços de Autorregulação: Áreas destinadas à recuperação emocional e sensorial para momentos de pausa em situações de sobrecarga ou crise.",
          "Setorização Funcional: Ambientes distribuídos para delimitar claramente as diferentes atividades terapêuticas, reduzindo distrações.",
          "Organização Sensorial dos Espaços: Distribuição que considera os diferentes níveis de estímulos sensoriais presentes.",
          "Segurança e Proteção: Preservação da integridade física, emocional e psicológica, com medidas preventivas de infraestrutura e circulação.",
          "Área de Espera e Recepção: Acolhedora, funcional, com mobiliário confortável, sinalização clara, ruído controlado e iluminação apropriada.",
          "Instalações Sanitárias: Vaso adaptado, lavatório acessível, barras de apoio, espelho em altura compatível, itens dimensionados para o público infantil e sanitários PCD (NBR 9050).",
          "Área de Processamento e Higienização de Materiais: Pia, bancada de apoio, armários e insumos para desinfecção dos recursos terapêuticos.",
          "Áreas Administrativas: Mobiliário ergonômico, informática, arquivos e suporte operacional.",
          "Depósito de Material de Limpeza (DML): Área específica para guarda organizada e segura de produtos de limpeza.",
          "Copa ou Espaço de Apoio: Geladeira, purificador de água, micro-ondas e mobiliário para refeições.",
          "Espaço Lúdico e de Integração: Brinquedos, mobiliário infantil seguro e recursos por faixa etária.",
          "Ambiente para Treinamento de Atividades de Vida Diária (AVDs): Espaço estruturado reproduzindo situações do cotidiano (autocuidado, higiene, alimentação, organização pessoal).",
          "Salas de Terapias Especializadas: Recursos e equipamentos compatíveis com o perfil assistencial e modalidades de reabilitação."
        ]
      },
      {
        id: "sub-5-9",
        title: "5.9 Recursos Terapêuticos e Equipamentos",
        content: [
          "Salas para Desenvolvimento de Competências: Espaço multifuncional destinado à realização de treinamentos de habilidades socioemocionais, reuniões clínicas e alinhamentos técnicos da equipe multidisciplinar, focado na psicoeducação, treinamento parental e articulação escolar.",
          "Materiais Lúdicos Terapêuticos: Jogos pedagógicos e cognitivos, brinquedos educativos estruturados, materiais para treino de habilidades sociais, recursos visuais e sequenciais, livros adaptados, brinquedos simbólicos, materiais para coordenação motora fina e global, recursos para AVDs e mobiliário adequado (mesa, cadeira e tatame de no mínimo 1cm de espessura).",
          "Salas de Fisioterapia e/ou Psicomotricidade: Suportes organizadores para halteres, tatames de alta densidade (3,0 cm x 3,0 cm de espessura), espelhos para biofeedback visual, bolas de Bobath (fitballs), mini camas elásticas, esteira ergométrica, barras paralelas para treino de marcha, simulador elíptico, bicicleta ergométrica, faixas elásticas, pranchas de equilíbrio, escadas terapêuticas, caneleiras e dispositivos auxiliares de marcha.",
          "Salas ou Ginásios para Terapia Ocupacional com Integração Sensorial: Dimensão mínima adequada para 2 terapeutas com atendimento individualizado (entre 20 m² e 30 m²), pé-direito alto (mínimo 2,80 m) para suspensões seguras. Piso totalmente coberto por tatames de densidade firme com espessura mínima de 30 mm (3 cm) antiderrapantes e contínuos (ou colchonetes de 3 cm sobrepostos). Trilho ou ponto de ancoragem fixo seguro, com mosquetões de alta resistência e destorcedores 360º. É VEDADO O USO DE CORRENTES METÁLICAS (risco de fraturas, desgaste e impacto na cabeça). No mínimo 3 tipos diferentes de equipamentos suspensos (plataforma retangular/circular, rede de lycra, pneu, tubão, balanço swing, trapézio, escadas, argolas ou rolo) com espaço livre de no mínimo 1 metro de distância de obstáculos. Equipamentos de solo: almofadões, túneis, corda grossa, boomerang de lycra e objetos ponderados.",
          "Infraestrutura e Equipamentos Recomendados para Atendimento pelo Método PediaSuit/TheraSuit: Sala ampla climatizada, piso antiderrapante com tatames emborrachados, rampa de acessibilidade e gaiola de habilidades com itens obrigatórios descritos na tabela abaixo:"
        ],
        table: {
          headers: ["Item / Recurso do Método PediaSuit", "Quantidade / Especificação"],
          rows: [
            ["Gaiola de Habilidades", "01 unidade instalada"],
            ["Jogo de pesos variados", "01 jogo com 6 unidades"],
            ["Jogo de roldanas", "02 unidades"],
            ["Par de pegaduras", "01 par"],
            ["Cordas estilo rapel", "10 unidades"],
            ["Bungees", "12 unidades (2 de 1,20m, 8 de 1m, 2 de 50 cm)"],
            ["Par de botas de couro", "01 par"],
            ["Cinto de couro", "Tamanhos variados"],
            ["Par de suporte para cotovelo", "01 par"],
            ["Par de pedia tornozeleira", "01 par"],
            ["Ganchos metálicos em S", "24 unidades"],
            ["Faixas suspensão", "12 unidades (tamanhos variados)"],
            ["Cinto de oito pontos", "01 unidade"],
            ["Paraquedas", "01 unidade"],
            ["Vestes terapêuticas complementares", "Tamanhos variados (XXS, XS, S, L, XL)"],
            ["Recursos complementares de marcha e equilíbrio", "Barras paralelas, escadas e rampas terapêuticas, pranchas e discos de equilíbrio, bolas de diferentes tamanhos, rolos, mini cama elástica, steps e espelhos para feedback visual"]
          ]
        }
      }
    ]
  }
];
