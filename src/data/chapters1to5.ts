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
    introduction: "O Manual de Boas Práticas para os Prestadores de Serviços de Terapias Especializadas, atuantes na assistência de pessoas Neurodivergentes, surgiu da necessidade de orientar profissionais e prestadores de serviços, integrantes da rede credenciada e não credenciada, quanto aos princípios de excelência assistencial. O documento consolida os pilares fundamentais para uma prática segura, ética, humanizada e baseada em evidências científicas.\n\nA Unimed Natal Cooperativa de Trabalho Médico desenvolveu esse manual buscando primordialmente assegurar a assertividade e efetividade dos serviços prestados aos nossos clientes, além de promover uma relação pautada na parceria e transparência junto aos nossos prestadores de serviços.\n\nO seu conteúdo está alinhado às diretrizes estabelecidas pelas resoluções da Diretoria Colegiada (RDC) da Agência Nacional de Vigilância Sanitária (ANVISA), bem como às demais normativas aplicáveis aos serviços de saúde, assistência especializada e práticas terapêuticas multiprofissionais. Dessa forma, ao longo deste documento, serão abordados princípios, diretrizes e procedimentos essenciais para a qualificação dos serviços prestados, com foco em promoção da segurança, do acolhimento, da inclusão, da ética profissional e da excelência no cuidado às pessoas neurodivergentes e suas famílias.",
    illustrationType: "manual",
    imageSrc: "/illustrations/cap1.jpg",
    imageCaption: "Equipe multidisciplinar alinhando diretrizes e padrões de qualidade assistencial.",
    subsections: [
      {
        id: "sub-1-1",
        title: "1.1 Objetivo Geral",
        content: [
          "Definir padrões e diretrizes de boas práticas para os prestadores de serviços de terapias especializadas voltadas aos atendimentos de beneficiários neurodivergentes, visando desfechos clínico-funcionais efetivos e a qualificação contínua da assistência dos serviços prestados."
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
    introduction: "Considerando a necessidade de fortalecimento contínuo da qualidade assistencial na rede, especialmente diante da identificação de casos com evolução terapêutica limitada ou ausência de desfechos clínicos e funcionais consistentes, a Assessoria Médica e a Auditoria em Terapias Especializadas, em parceria com a Gerência de Terapias Especiais e a Gerência dos Espaços de Multiterapias da Unimed Natal, instituíram em outubro de 2025 o Projeto TEAMPARO, iniciado com a realização de Rodas de Conversa e Escuta Qualificada às Famílias de beneficiários inseridos na assistência especializada voltada ao público neurodivergente.\n\nO Programa TEAmparo configura-se como uma estratégia integrada de cuidado no contexto das terapias especializadas, orientada por desfechos clínicos-funcionais, mensuráveis e sustentáveis. Sua operacionalização ocorre por meio da interlocução entre eixos assistenciais e de matriciamento, estruturados para atuar de forma integrada sobre as diferentes dimensões do cuidado ao beneficiário neurodivergente.\n\nNesse contexto, a organização do Programa favorece a ampliação da rastreabilidade assistencial, o monitoramento sistemático de indicadores clínicos e funcionais, bem como o fortalecimento dos processos de auditoria em saúde, conferindo maior robustez técnico-assistencial à gestão do cuidado e ampliando a capacidade de avaliação da efetividade terapêutica.\n\nSob a perspectiva da qualidade, da integralidade e da inovação assistencial, o suporte à família atípica deixa de ocupar um papel complementar e passa a ser reconhecido como elemento estruturante do cuidado, com impacto direto na adesão terapêutica, na continuidade do tratamento e nos desfechos clínicos dos beneficiários inseridos na rede de assistência especializada.\n\nA proposta do Programa rompe com o modelo tradicional centrado exclusivamente na criança e passa a reconhecer a família como agente terapêutico ativo e corresponsável pelo processo de cuidado, promovendo maior integração entre a equipe assistencial, o beneficiário e o contexto familiar.",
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
          "Promover acolhimento e apoio às famílias atípicas, espaços estruturados de conscientização, diálogo e escuta qualificada, possibilitando a troca de experiências, rede de suporte e orientação no percurso terapêutico;",
          "Intermediar a comunicação entre as diferentes áreas da operadora, promovendo respostas institucionais às demandas apresentadas pelas famílias;",
          "Fomentar o diálogo interinstitucional e a integração entre os diferentes atores da sociedade civil, favorecendo a ampliação da compreensão acerca das necessidades das famílias e subsidiando a construção de estratégias colaborativas voltadas ao aprimoramento da assistência terapêutica especializada;",
          "Impulsionar ações de Educação e Promoção em Saúde, voltadas à orientação familiar e ao fortalecimento de estratégias que favoreçam o monitoramento do progresso terapêutico dos beneficiários;",
          "Incentivar a formação de comissões de pais nos serviços credenciados, com a finalidade de fortalecer a participação ativa das famílias na construção, no acompanhamento e na avaliação das práticas assistenciais especializadas, promovendo maior integração entre equipes assistenciais, beneficiários e rede de apoio;",
          "Impulsionar a utilização pelos prestadores de serviços da plataforma institucional da operadora focada na gestão, acompanhamento e avaliação de desfecho de terapias para neurodivergentes;",
          "Desenvolver o aplicativo digital (app TEA) voltado ao acompanhamento do percurso assistencial dos beneficiários, possibilitando o registro de informações relevantes do tratamento, o monitoramento de indicadores terapêuticos e a facilitação da comunicação entre famílias, rede assistencial e operadora;",
          "Fortalecer a Linha de Cuidado, através de um conjunto sistematizado de ações e serviços de saúde interligados, voltado para o acompanhamento integral e contínuo da pessoa neurodivergente, abrangendo desde a atenção primária até os níveis especializados de assistência;",
          "Fortalecer a auditoria em terapias especializadas é fundamental para assegurar a qualidade, efetividade, segurança e sustentabilidade dos serviços assistenciais ofertados;",
          "Incentivar modelos assistenciais em saúde que promovam autonomia funcional, inclusão social e qualidade de vida, com impactos diretos sobre a sua vida prática e cotidiana;",
          "Acompanhar os resultados/indicadores e impactos das ações desenvolvidas."
        ]
      },
      {
        id: "sub-2-3",
        title: "2.3 O Programa TEAMPARO Como Pilar Para Fundamentação Da Linha De Cuidado Para Crianças E Jovens Neurodivergentes",
        content: [
          "A organização de uma Linha de Cuidado para crianças e jovens neurodivergentes constitui uma estratégia essencial para a qualificação da assistência em saúde suplementar, promovendo a integração entre os diferentes pontos de atenção, a racionalização dos recursos assistenciais e a melhoria dos desfechos clínicos e funcionais.",
          "Nesse contexto, o Programa TEAMPARO configura-se como o principal eixo estruturante assistencial, estabelecendo e mobilizando diretrizes para a coordenação do cuidado, definição de fluxos, responsabilidades, protocolos clínicos e mecanismos de monitoramento da qualidade, de forma a garantir uma assistência integral, contínua e centrada no beneficiário e sua família.",
          "A Linha de Cuidado fundamenta-se no modelo de atenção integral, contemplando desde as ações de vigilância do desenvolvimento neuropsicomotor até o acompanhamento longitudinal dos indivíduos com condições relacionadas à neurodivergência. Seu propósito é assegurar a identificação precoce de sinais de atraso do neurodesenvolvimento, o acesso oportuno às intervenções terapêuticas e a adequada articulação entre os diferentes níveis de atenção, favorecendo a evolução funcional e a participação social do beneficiário.",
          "Essa estratégia assistencial abrange crianças e adolescentes com o diagnóstico de Transtorno do Espectro Autista (TEA), Transtorno do Déficit de Atenção e Hiperatividade (TDAH), transtornos do desenvolvimento da linguagem, deficiência intelectual, transtornos motores, atrasos globais do desenvolvimento, síndromes genéticas e outras condições clínicas associadas a alterações do neurodesenvolvimento, incluindo prematuridade, intercorrências perinatais e gestações de alto risco.",
          "Historicamente, os principais desafios relacionados à assistência desse público incluem o diagnóstico tardio, a fragmentação do cuidado e a baixa integração entre os diversos serviços envolvidos no processo assistencial. Tais fatores podem comprometer a efetividade das intervenções e impactar a sustentabilidade do sistema de saúde.",
          "Diante desse cenário, o Programa TEAMPARO adota como princípios norteadores:",
          "• Centralidade no beneficiário e em sua família;\n• Integralidade e longitudinalidade do cuidado;\n• Interdisciplinaridade e trabalho colaborativo;\n• Intervenção precoce baseada em evidências científicas;\n• Elaboração e monitoramento do Projeto Terapêutico Singular (PTS);\n• Coordenação assistencial entre os diferentes níveis de atenção;\n• Avaliação contínua de resultados por meio de indicadores clínicos e operacionais.",
          "A operacionalização da Linha de Cuidado pressupõe a integração dos diferentes componentes da rede assistencial:",
          "• Atenção Primária à Saúde (APS): principal porta de entrada do sistema, responsável pela vigilância do desenvolvimento infantil, rastreamento precoce de alterações e coordenação inicial do cuidado.",
          "• Atenção Especializada: composta pela rede de clínicas e serviços multiprofissionais especializados, com elaboração do Projeto Terapêutico Singular e execução das intervenções terapêuticas.",
          "• Atenção Hospitalar: destinada ao suporte assistencial em situações de urgência, emergência e internação, garantindo continuidade e adequação do cuidado em todos os cenários clínicos.",
          "A identificação precoce de sinais de atraso do neurodesenvolvimento é de extrema importância e precisa começar do consultório do pediatra geral, com maior vigilância do desenvolvimento nas consultas de puericultura desde os primeiros meses de vida da criança. Para isso, o uso de instrumentos como por exemplo: o M-CHAT adaptado, deve ser estimulado para serem preenchidos pelos pediatras. Dessa forma, teremos mecanismos de rastreio precoce com atenção aos marcos do desenvolvimento, o que levará ao encaminhamento precoce para as intervenções necessárias.",
          "Importa destacar que o início das intervenções terapêuticas não deve estar condicionado à conclusão do processo diagnóstico, considerando que a definição diagnóstica de determinadas condições do neurodesenvolvimento pode demandar acompanhamento longitudinal, a estimulação precoce constitui medida fundamental para potencializar ganhos funcionais e minimizar prejuízos ao desenvolvimento.",
          "Outro aspecto relevante da Linha de Cuidado refere-se à qualificação diagnóstica e à adequada estratificação das necessidades assistenciais dos beneficiários. No caso do Transtorno do Espectro Autista, por exemplo, a identificação criteriosa dos níveis de suporte e das comorbidades associadas permite maior assertividade na definição dos objetivos terapêuticos e na alocação dos recursos assistenciais.",
          "Nesse contexto, o Projeto Terapêutico Singular (PTS) assume papel central como instrumento de planejamento interdisciplinar, devendo ser construído de forma compartilhada entre equipe assistencial, beneficiário e família. O PTS deve contemplar objetivos clínicos e funcionais, definição das modalidades terapêuticas, frequência dos atendimentos, metas evolutivas e critérios para reavaliação periódica.",
          "As intervenções podem envolver diferentes modalidades terapêuticas e abordagens baseadas em evidências, incluindo programas de intervenção comportamental, modelos naturalísticos de desenvolvimento e estratégias multiprofissionais, como Terapia Ocupacional, Fonoaudiologia, Psicologia, Integração Sensorial, Terapia Cognitivo-Comportamental, Fisioterapia e outras práticas reconhecidas cientificamente. Ressalta-se que a escolha do modelo terapêutico deve considerar as necessidades individuais do beneficiário, priorizando ganhos de funcionalidade, autonomia e participação social.",
          "A efetividade do cuidado depende, ainda, da participação ativa da família e dos ambientes naturais de desenvolvimento, especialmente o contexto escolar, reconhecidos como componentes essenciais para a generalização de habilidades, fortalecimento da adesão terapêutica e promoção do suporte psicossocial.",
          "Paralelamente, a coordenação e a organização da rede credenciada devem contemplar os critérios técnicos para indicação terapêutica, com protocolos assistenciais, com regulação do acesso e melhor monitoramento de resultados.",
          "A gestão da Linha de Cuidado compreende, portanto, a coordenação entre os diversos níveis assistenciais, o acompanhamento longitudinal dos beneficiários, a realização de reavaliações periódicas e a adequação contínua dos planos terapêuticos às necessidades evolutivas de cada indivíduo.",
          "A implementação plena do Programa TEAMPARO proporciona benefícios assistenciais e organizacionais relevantes, destacando-se:",
          "• Redução do tempo para identificação e diagnóstico das alterações do neurodesenvolvimento;\n• Início oportuno das intervenções terapêuticas;\n• Garantia de continuidade e coordenação do cuidado;\n• Maior padronização das práticas assistenciais;\n• Qualificação da rede prestadora e fortalecimento da relação com os cooperados;\n• Monitoramento sistemático dos desfechos clínicos e funcionais;\n• Uso racional dos recursos assistenciais;\n• Contribuição para a sustentabilidade econômico-financeira da operadora;\n• Mitigação de riscos assistenciais e redução da judicialização.",
          "Dessa forma, a consolidação da Linha de Cuidado exige a implantação e o aperfeiçoamento contínuo de fluxos assistenciais, protocolos clínicos institucionais, critérios técnicos para indicação terapêutica, qualificação da rede prestadora e programas permanentes de educação continuada para médicos cooperados e equipes multiprofissionais, garantindo que o Programa TEAMPARO se constitua como um modelo de excelência em gestão do cuidado às pessoas neurodivergentes."
        ]
      },
      {
        id: "sub-2-4",
        title: "2.4 Metodologia",
        content: [
          "A proposta metodológica do Programa TEAmparo fundamenta-se na promoção de espaços de escuta qualificada, orientação e articulação intersetorial entre beneficiários, familiares, equipe assistencial da Unimed Natal, prestadores de serviços especializados e sociedade civil, com vistas ao fortalecimento da qualidade da assistência ofertada no contexto das terapias especializadas e à construção de percursos terapêuticos mais efetivos, humanizados e centrados nas necessidades individuais dos beneficiários neurodivergentes.",
          "Nesse contexto, as rodas de conversa configuram-se como dispositivos coletivos de acolhimento, diálogo e compartilhamento de experiências, conduzidos por profissionais da equipe técnica e da gestão assistencial da operadora. Esses encontros têm como finalidade promover orientação às famílias, fortalecer a rede de apoio familiar, ampliar a corresponsabilização no cuidado e identificar as demandas relacionadas ao percurso terapêutico e assistencial dos beneficiários."
        ]
      },
      {
        id: "sub-2-5",
        title: "2.5 Eixos/Projetos Do Programa Teamparo E Linha De Cuidado",
        content: [
          "O programa é operacionalizado através de três eixos estratégicos principais:"
        ],
        bullets: [
          "Eixo 1: TEAmparo Família — Objetivo: Fortalecer a família como agente terapêutico ativo no processo de cuidado e desenvolvimento do beneficiário neurodivergente. Ações: Acolhimento e escuta qualificada; Educação em Saúde voltada aos cuidadores e familiares; Capacitação e treinamento parental; Orientações para manejo funcional em ambiente domiciliar; Fortalecimento da participação familiar no processo terapêutico. Critérios de Monitoramento: Adesão familiar ao plano terapêutico; Participação nas atividades e ações educativas; Aplicação das estratégias terapêuticas no ambiente domiciliar; Engajamento familiar no acompanhamento multiprofissional.",
          "Eixo 2: Monitoramento e Auditoria do Cuidado — Objetivo: Promover o acompanhamento sistemático da efetividade assistencial, da qualidade do cuidado e dos desfechos clínico-funcionais. Ações: Utilização de checklist de efetividade terapêutica; Reavaliação multiprofissional semestral; Monitoramento de indicadores assistenciais e funcionais; Correlação entre engajamento familiar e evolução clínica; Auditoria técnica dos registros em prontuário e planos terapêuticos. Critérios de Monitoramento: Evolução funcional do beneficiário; Cumprimento das metas terapêuticas; Frequência e adesão ao tratamento; Qualidade dos registros assistenciais; Evidências de evolução clínica mensurável.",
          "Eixo 3: Cuidado Centrado no Beneficiário — Objetivo: Garantir intervenções individualizadas, humanizadas e baseadas em evidências científicas, com foco na evolução funcional e na qualidade de vida do beneficiário. Ações: Elaboração do Plano Terapêutico Individualizado (PTI); Monitoramento por marcos do desenvolvimento; Avaliação periódica de desfechos clínicos e funcionais; Definição de metas terapêuticas individualizadas; Integração multiprofissional no processo assistencial. Critérios de Monitoramento: Evolução funcional; Aquisição e generalização de habilidades; Redução de comportamentos disfuncionais; Ganhos em autonomia e participação social; Alcance das metas terapêuticas estabelecidas no PTI."
        ]
      }
    ]
  },
  {
    id: "chap-3",
    number: 3,
    title: "Sobre a Auditoria em Terapias para Neurodivergentes",
    introduction: "O auditor é o profissional responsável por garantir a conformidade de produtos e processos internos de uma organização, atestando, através de análises, levantamentos e relatórios precisos sua eficácia.\n\nSeu trabalho está em constante aprendizado, buscando sempre pelo aprimoramento de suas habilidades e, simultaneamente, se mantendo atualizado acerca das alterações nas normas de auditoria.",
    illustrationType: "auditor",
    imageSrc: "/illustrations/cap3.jpg",
    imageCaption: "Auditoria especializada em terapias: diálogo construtivo e garantia de conformidade técnica.",
    subsections: [
      {
        id: "sub-3-1",
        title: "3.1 Perfil do Auditor",
        content: [
          "O mercado de trabalho exige que os profissionais da área contem com habilidades essenciais:"
        ],
        bullets: [
          "Planejamento estratégico: Elaboração de um plano de ação para que a implementação de novas táticas apresente bons resultados a curto, médio e longo prazo;",
          "Conhecimento teórico e prático: Total entendimento das normas que serão aplicadas, visando garantir a assertividade dos novos processos e a conformidade dos demais;",
          "Comunicação efetiva e não violenta: Transmissão de informações e troca de ideias e estratégias com a gestão de forma clara e pertinente, evitando ruídos que possam atrasar ou dificultar o processo de auditoria;",
          "Integridade: Devem executar seus trabalhos com honestidade, diligência e responsabilidade. Devem observar a lei e fazer as divulgações esperadas pela legislação e pela profissão, respeitar e contribuir para os objetivos legítimos e éticos da organização.",
          "Objetividade: Não devem auditar de qualquer prestador ou atividade que possa prejudicar ou que presumidamente prejudicaria a sua avaliação imparcial. Não devem aceitar qualquer coisa que possa prejudicar ou que presumidamente prejudicaria o seu julgamento profissional. Devem auditar com base na ciência, na teoria e na norma administrativa visando a sustentabilidade.",
          "Orientação: O auditor deve informar sobre as não conformidades evidenciadas durante a auditoria, deixando o prestador ciente. O auditor não deve iniciar conflito com o prestador, sendo a comunicação clara e objetiva.",
          "Integração e alinhamento: Em caso de dúvidas sobre serviços para os quais não possua habilidades específicas, o auditor deverá consultar o especialista da equipe pela área, a fim de obter os devidos esclarecimentos. Dessa forma, contribuirá para o aprimoramento contínuo de sua proficiência, bem como para o aumento da eficácia e da qualidade na execução de suas atividades.",
          "Harmonia: A equipe de auditoria atuará de maneira integrada, alinhada e colaborativa com a operadora e os demais colegas, prezando por relações profissionais respeitosas e evitando conflitos infundados. Sua atuação deverá estar voltada à promoção de boas práticas, à eficiência dos processos e à sustentabilidade da operadora."
        ]
      },
      {
        id: "sub-3-2",
        title: "3.2 Atuação do Auditor em Terapias Especializadas para Neurodivergentes",
        content: [
          "Para a Unimed Natal, o auditor em Terapias Especializadas é um profissional qualificado, tecnicamente competente e com amplo conhecimento na área, comprometido com a integridade e a ética em sua atuação. Trata-se de um agente fundamental na análise sistêmica e técnica da qualidade dos serviços prestados ao público neurodivergente.",
          "Entre suas atribuições, o auditor realiza a análise de documentos assistenciais, prontuários, prescrições e registros clínicos, acompanhando a execução das intervenções terapêuticas e a trajetória assistencial do beneficiário. Também aplica instrumentos e checklists de avaliação, com o objetivo de monitorar a evolução clínica e funcional, a efetividade das intervenções e o alcance das metas terapêuticas estabelecidas.",
          "Como parte do processo de auditoria, promove momentos de escuta qualificada com familiares e responsáveis, buscando compreender a percepção sobre a evolução do beneficiário, a sua funcionalidade nos diferentes contextos e a qualidade da assistência recebida. Essas informações complementam a análise técnica e contribuem para uma avaliação mais abrangente dos resultados terapêuticos.",
          "Além disso, é responsável pela elaboração de pareceres técnicos, pela análise de casos específicos e pela avaliação dos serviços prestados por profissionais e instituições credenciadas ou não credenciadas, subsidiando a tomada de decisão com base em critérios técnicos, assistenciais e regulatórios.",
          "O auditor técnico também desempenha um papel essencial na identificação de possíveis falhas assistenciais, avaliando todo o percurso do cuidado com foco na segurança, na qualidade da assistência e no bem-estar do beneficiário.",
          "A auditoria especializada é composta por profissionais da área da saúde, como médicos, enfermeiros, psicólogos, fisioterapeutas, profissionais de educação física, fonoaudiólogos e terapeutas ocupacionais. Cada profissional contribui com a sua expertise técnica na análise documental, no acompanhamento clínico e na avaliação das condutas terapêuticas, assegurando que o atendimento prestado esteja alinhado às necessidades do beneficiário e às boas práticas assistenciais."
        ]
      },
      {
        id: "sub-3-3",
        title: "3.3 Tipos De Auditoria",
        content: [
          "Na Unimed Natal, o auditor em Terapias Especializadas atua basicamente em quatro modalidades de auditoria:",
          "• Auditoria preventiva (ou prévia): Realizada antes da execução do procedimento e tem como finalidade avaliar a pertinência da solicitação com base em critérios técnicos, assistenciais, regulatórios e contratuais. Seu objetivo é verificar a adequação da indicação clínica, a cobertura contratual e a conformidade com as diretrizes da Agência Nacional de Saúde Suplementar (ANS) e demais normativas aplicáveis. São avaliados pedidos médicos, relatórios clínicos, planos terapêuticos, avaliações multidisciplinares e protocolos assistenciais. Destaca-se a atuação do Núcleo de Cuidado Integrado, que participa do processo centrado no beneficiário com avaliação integrada entre o médico pediatra e a equipe multiprofissional.",
          "• Auditoria Concorrente: Realizada enquanto o beneficiário ainda está em atendimento. Seu objetivo é acompanhar a assistência prestada em tempo real, avaliando a qualidade do cuidado e a adequação dos procedimentos realizados. O auditor analisa prontuários, evoluções multiprofissionais e registros assistenciais, podendo orientar ajustes necessários para garantir uma assistência segura, eficiente e em conformidade com as normas da ANS e protocolos institucionais.",
          "• Auditoria de Qualidade: Tem como objetivo assegurar que os atendimentos prestados aos beneficiários da Unimed Natal sejam realizados com segurança, efetividade e alinhamento às melhores práticas assistenciais e evidências científicas. Sua atuação é transversal e está presente em todas as etapas da auditoria, apoiando a análise documental, assistencial, operacional e de resultados terapêuticos. Monitora a adequação das intervenções, a qualidade dos registros, a evolução dos beneficiários e o cumprimento dos protocolos. Durante as auditorias concorrentes, são realizadas observações assistenciais, aplicação do checklist e escuta qualificada com familiares.",
          "• Auditoria Retrospectiva (ou de contas): Realizada após a conclusão do atendimento e tem como objetivo analisar os procedimentos executados, verificando a conformidade das informações registradas e identificando possíveis inconsistências. São avaliados documentos como frequência de atendimento, formulários de acompanhamento terapêutico, evoluções clínicas e prontuário multiprofissional, contribuindo para o controle da qualidade assistencial, a adequada utilização dos recursos e a conformidade institucional."
        ]
      }
    ]
  },
  {
    id: "chap-4",
    number: 4,
    title: "Diretrizes Administrativas",
    introduction: "As Diretrizes e Normas administrativas estabelecem os requisitos mínimos que devem ser observados pelo auditor durante a execução das atividades de auditoria. Correspondem a diretrizes e critérios definidos pela operadora, regulamentada pela Agência Nacional de Saúde Suplementar (ANS), com o objetivo de garantir a obtenção de informações adequadas, pertinentes e confiáveis, capazes de fundamentar as análises, opiniões e conclusões do auditor em relação aos processos, programas e serviços auditados.\n\nEssas normas são instituídas pela operadora, repassadas e orientadas aos prestadores, cabendo à auditoria acompanhar e monitorar seu cumprimento, visando assegurar a qualidade assistencial, a conformidade dos processos e a sustentabilidade dos serviços prestados.\n\nVisando estabelecer requisitos de Boas Práticas para o funcionamento dos serviços de saúde em terapias especializadas, estas orientações fundamentam-se na qualificação da assistência, na humanização da atenção e da gestão, bem como na prevenção, redução e controle de riscos relacionados à segurança dos beneficiários, profissionais, processos assistenciais e meio ambiente.\n\nOs serviços especializados devem adotar rotinas administrativas e organizacionais que assegurem a conformidade com as normativas sanitárias vigentes, promovendo a rastreabilidade das informações, a padronização dos processos de trabalho, a segurança assistencial e a melhoria contínua da qualidade dos serviços ofertados.",
    illustrationType: "admin",
    imageSrc: "/illustrations/cap4.jpg",
    imageCaption: "Diretrizes administrativas, recepção acolhedora e controle de fluxo assistencial.",
    subsections: [
      {
        id: "sub-4-0",
        title: "Das Condições Organizacionais e de Gestão em Saúde",
        content: [
          "Recomenda-se que os prestadores mantenham processos sistemáticos de monitoramento, avaliação e gerenciamento de riscos, contemplando aspectos assistenciais, operacionais, ambientais e éticos:"
        ],
        bullets: [
          "O serviço de saúde deve possuir regimento interno ou documento equivalente, atualizado, contemplando a definição e a descrição de todas as suas atividades técnicas, administrativas e assistenciais, responsabilidades e competências;",
          "Os serviços devem possuir licença atualizada de acordo com a legislação sanitária local, afixada em local visível ao público;",
          "O serviço de saúde deve estar inscrito e manter seus dados atualizados no Cadastro Nacional de Estabelecimentos de Saúde - CNES;",
          "O serviço de saúde deve ter um responsável técnico (RT) e um substituto;",
          "O serviço de saúde deve possuir profissional habilitado que responda pelas questões operacionais durante o seu período de funcionamento;",
          "O serviço de saúde deve prover infraestrutura física, recursos humanos, equipamentos, insumos e materiais necessários à operacionalização do serviço de acordo com a demanda, modalidade de assistência prestada e a legislação vigente;",
          "A direção e o responsável técnico do serviço de saúde têm a responsabilidade de planejar, implantar e garantir a qualidade dos processos;",
          "O serviço de saúde deve garantir mecanismos de identificação dos ambientes terapêuticos, profissionais, pacientes e familiares;",
          "O serviço de saúde deve manter disponíveis registros de formação e qualificação dos profissionais compatíveis com as funções desempenhadas;",
          "O serviço de saúde deve realizar o gerenciamento de suas tecnologias de forma a atender as necessidades do serviço mantendo as condições de seleção, aquisição, armazenamento, instalação, funcionamento, distribuição, descarte e rastreabilidade."
        ]
      },
      {
        id: "sub-4-1",
        title: "4.1 Da Gestão de Infraestrutura",
        content: [
          "As condições estruturais prediais do estabelecimento devem observar:",
          "• Projeto Básico de Arquitetura: O serviço de saúde deve ter seu projeto básico de arquitetura atualizado, em conformidade com as atividades desenvolvidas e aprovado pela vigilância sanitária e demais órgãos competentes, inclusive através dos seus alvarás de funcionamento e vigilância sanitária.",
          "• Instalações Prediais: As instalações de água, esgoto, energia elétrica, gases, climatização, proteção e combate a incêndio, comunicação e outras existentes devem atender às exigências dos códigos de obras e posturas locais e normas técnicas.",
          "• Condições de Conservação: Manter as instalações físicas dos ambientes externos e internos em boas condições de conservação, segurança, organização, conforto e limpeza.",
          "• Gerenciamento de Riscos: Executar ações de gerenciamento dos riscos de acidentes inerentes às atividades desenvolvidas.",
          "• Iluminação e Ventilação: Ambientes dotados de iluminação e ventilação compatíveis com o desenvolvimento das atividades.",
          "• Qualidade da Água: Garantir a limpeza dos reservatórios de água a cada seis meses com registro formal da capacidade e da limpeza periódica.",
          "• Manutenção Predial: Realizar ações de manutenção preventiva e corretiva das instalações prediais, de forma própria ou terceirizada."
        ]
      },
      {
        id: "sub-4-2",
        title: "4.2 Sobre a Biometria Facial",
        content: [
          "Uso de imagem na Biometria Facial para prestadores credenciados e prestadores não credenciados com a biometria facial implementada:",
          "No que se refere à captura de imagens por meio da Biometria Facial, a Unimed Natal reafirma seu compromisso com a proteção integral da criança e do adolescente, ressaltando que é estritamente proibida a realização de fotografias em quaisquer situações que possam comprometer sua integridade, dignidade ou segurança.",
          "Registros de Imagens na Biometria Facial: Reforçamos que não serão aceitas fotos aleatórias que não mostrem o beneficiário. Mesmo quando a identificação da imagem é prejudicada por alguma situação de força maior, será avaliado se houve tentativas reais de captura, em vez de fotos de objetos como paredes, por exemplo.",
          "Registro de Falhas no Sistema de Biometria Facial: Em casos de instabilidade do sistema, os atendimentos não deverão ser interrompidos ou suspensos, devendo ocorrer normalmente, com o devido registro nas folhas de frequência e nas evoluções clínicas. A instabilidade identificada deve ser registrada no campo de observações da evolução.",
          "• Erro identificado pela Unimed Natal: Haverá comunicação oficial da operadora, através do Núcleo de Gestão de Redes TEA. Após isso, deverá ser enviado XML para cobrança dos atendimentos realizados, com retirada da glosa CM100 (sem biometria facial) do período apontado.",
          "• Erro por responsabilidade da clínica (internet local, energia): O XML será enviado com glosa CM100. Posteriormente, deverá ser realizado recurso de glosa mediante apresentação de documentação técnica e evidências comprobatórias.",
          "• Justificativas Excepcionais: Em situações excepcionais em que não seja possível realizar o registro da biometria facial no check-out, o terapeuta poderá registrar justificativa detalhando o motivo. Cada profissional poderá realizar até 10 justificativas por mês, sujeitas à análise técnica da Auditoria.",
          "Evidências comprobatórias aceitas: Capturas de tela (prints) com mensagens de erro; Registros gerados pelo aplicativo; Protocolos de chamados junto ao suporte técnico; Registros de evolução do atendimento; Notas da operadora de telecomunicação ou certidões de queda de energia da COSERN."
        ]
      },
      {
        id: "sub-4-3",
        title: "4.3 Sobre o Monitoramento por Câmeras de Segurança",
        content: [
          "Nos termos da Lei Estadual nº 12.275, de 18 de julho de 2025, os fornecedores situados no Estado do Rio Grande do Norte que realizem atendimentos clínicos ou de reabilitação a pessoas com deficiência deverão observar a obrigatoriedade de instalação de câmeras de monitoramento nos ambientes de atendimento, respeitadas as normas de privacidade, sigilo profissional, acessibilidade e proteção de dados pessoais.",
          "• Responsabilidade Exclusiva: A responsabilidade pela instalação, manutenção, funcionamento, monitoramento, guarda segura das imagens, controle de acesso e obtenção do consentimento prévio e por escrito do paciente ou de seu responsável legal será do próprio fornecedor/prestador, por meio de seu responsável técnico ou diretor da clínica.",
          "• Captação Estritamente Visual: As câmeras deverão captar somente imagens, sendo VEDADA A CAPTAÇÃO DE ÁUDIO em respeito ao sigilo profissional e LGPD. As imagens deverão ser armazenadas de forma segura, com acesso restrito, pelo período mínimo previsto em lei, e utilizadas exclusivamente para fins de segurança e controle de qualidade dos serviços.",
          "• Vistorias da Unimed Natal: A operadora poderá, no âmbito de seus processos de auditoria e qualificação, verificar a adoção das medidas exigidas pela legislação mediante solicitação de evidências de conformidade."
        ]
      },
      {
        id: "sub-4-4",
        title: "4.4 Sobre a Duração das Sessões",
        content: [
          "Cumprimento do Tempo das Sessões: A Unimed Natal esclarece que a política de tolerância a atrasos é uma definição administrativa interna de cada serviço de saúde. No entanto, é imprescindível que os prestadores observem o tempo de duração das sessões, conforme previsto contratualmente, nos acordos firmados e nas normativas técnicas aplicáveis.",
          "• Tolerância Máxima: Em situações excepcionais, e com o objetivo de evitar prejuízos ao plano terapêutico do beneficiário, poderá ser admitida tolerância máxima de atraso correspondente a até 25% da duração total da sessão. Nos atendimentos compostos por sessões consecutivas, essa tolerância aplica-se exclusivamente à primeira sessão do período, não sendo extensiva às sessões subsequentes.",
          "• Exemplo Prático (Sessões Consecutivas ABA): Nos casos em que o beneficiário realiza duas sessões consecutivas de ABA, a tolerância de atraso será considerada apenas para a primeira sessão. Assim, em uma sessão com duração prevista de 60 minutos, será admitido atraso de até 15 minutos, desde que o beneficiário permaneça em atendimento por, no mínimo, 45 minutos. A segunda sessão deverá ocorrer integralmente, conforme o horário programado.",
          "Ressalta-se que essa tolerância deve ocorrer apenas de forma pontual, não podendo se tornar uma prática recorrente ou habitual."
        ]
      },
      {
        id: "sub-4-5",
        title: "4.5 e 4.6 Sobre Antecipação e Reposição de Sessões",
        content: [
          "• Terapias Não Intensivas (4.5): As antecipações e reposições devem ocorrer conforme a organização e disponibilidade das agendas dos serviços, evitando a sobrecarga terapêutica que gere estresse, fadiga e prejuízos ao desempenho funcional. Em casos excepcionais, a reposição poderá ser analisada individualmente. Nos casos de Multiterapias, as reposições não deverão ultrapassar o limite de duas sessões consecutivas.",
          "• Terapias Intensivas (4.6 - ABA, Denver, PediaSuit): Recomenda-se atenção especial à carga horária diária executada. Intervenções excessivas, especialmente superiores a quatro horas por dia, podem impactar negativamente em aspectos importantes do desenvolvimento da criança, incluindo seu direito à escolarização, ao lazer e à vivência plena da infância. Em situações de ausência, a reposição deve ocorrer apenas quando não houver risco de sobrecarga terapêutica."
        ]
      },
      {
        id: "sub-4-7",
        title: "4.7 Critérios de Auditoria para Sessões Sequenciais e Excedentes",
        content: [
          "Para evitar sobrecargas terapêuticas, o sistema já parametriza regras de realização de terapias sequenciais no mesmo dia:",
          "• Para sessões realizadas por psicólogos, fonoaudiólogos, terapeutas ocupacionais, psicomotricistas, psicopedagogos: limite máximo de até 2 sessões diárias de cada terapia.",
          "• Para terapias habitualmente intensivas: limite correspondente a até 4 horas diárias de atendimento, ressalvadas situações específicas de decisão judicial, liminar ou acordos formalizados.",
          "• Não serão aceitos excedentes de sessões além do quantitativo solicitado pelo médico assistente, da carga horária diária estabelecida ou da requisição previamente autorizada pela operadora."
        ]
      },
      {
        id: "sub-4-8",
        title: "4.8 Realização de Terapias em Finais de Semana e Feriados",
        content: [
          "Os atendimentos terapêuticos especializados destinados ao público neurodivergente deverão ser realizados no período compreendido entre 7h e 19h em dias úteis, observando-se horários oficialmente registrados e compatíveis com a estrutura operacional do serviço credenciado.",
          "A definição desses horários considera aspectos biopsicossociais fundamentais ao desenvolvimento infantil e adolescente, respeitando o direito ao descanso, ao convívio familiar, à frequência escolar, ao lazer e à rotina saudável (ECA).",
          "Não serão aceitos atendimentos em horários incompatíveis com a preservação da rotina infantojuvenil (períodos noturnos tardios, madrugadas, finais de semana e feriados), salvo em situações excepcionais devidamente justificadas do ponto de vista assistencial e previamente autorizadas pela operadora."
        ]
      },
      {
        id: "sub-4-9",
        title: "4.9 Execução das Terapias para Prestadores sem Biometria Facial",
        content: [
          "Nos casos de prestadores que ainda não utilizam o sistema de biometria facial, cada modalidade terapêutica deverá ser executada de forma separada, observando-se o horário efetivo de realização de cada atendimento. As sessões de uma mesma especialidade deverão ser realizadas e registradas em seu respectivo momento, não sendo orientado o lançamento conjunto ou antecipado de sessões de modalidades distintas.",
          "Exemplo: Caso o plano preveja 4 sessões de ABA, 1 sessão de Fonoaudiologia e 2 de T.O., as 4 sessões de ABA deverão ser executadas conforme seu horário. Posteriormente, a sessão de Fonoaudiologia em seu respectivo horário, e as 2 de T.O. quando efetivamente realizadas. Cada modalidade deve possuir registro próprio."
        ]
      },
      {
        id: "sub-4-10",
        title: "4.10 Acesso Aos Documentos",
        content: [
          "Todos os documentos solicitados pela auditoria deverão ser disponibilizados no momento da análise presencial, sem possibilidade de envio posterior.",
          "A apresentação imediata da documentação é fundamental para garantir a efetividade das auditorias retrospectivas, concorrentes e de qualidade, assegurando a rastreabilidade das informações, a transparência dos processos e a adequada validação dos atendimentos."
        ]
      },
      {
        id: "sub-4-11",
        title: "4.11 Registros em Prontuário e Documentos Assistenciais - Proibição de Grafite",
        content: [
          "NÃO SERÁ ACEITO NENHUM TIPO DE REGISTRO REALIZADO EM LÁPIS GRAFITE nos prontuários, frequências, evoluções terapêuticas ou demais documentos assistenciais apresentados à auditoria.",
          "Essa medida é necessária para garantir a integridade, a segurança e a confiabilidade das informações registradas, uma vez que anotações em lápis podem ser facilmente apagadas, alteradas ou sofrer desgaste ao longo do tempo, comprometendo a validade documental dos registros permanentes."
        ]
      },
      {
        id: "sub-4-12",
        title: "4.12 Sobre a Utilização da Folha de Frequência",
        content: [
          "Com a implementação da biometria facial, o registro de frequência em papel deixa de ser necessário para fins de comprovação dos atendimentos validados biometricamente. Contudo, para os prestadores que ainda não possuem a biometria facial ativa, o registro de frequência física permanece obrigatório e essencial.",
          "Orientações obrigatórias sobre o uso da frequência:",
          "• Preenchimento diário ao término de cada atendimento, vedado o preenchimento antecipado;\n• Uma folha de frequência individualizada para cada modalidade e ambiente terapêutico;\n• Cabeçalho contendo: nome da escola e turno de estudo, nome do(s) responsável(is) e telefone de contato;\n• Assinatura por extenso e legível dos responsáveis com indicação de parentesco/vínculo caso seja outro acompanhante (proibidas rubricas);\n• Atendimentos de ABA em ambiente escolar (liminar): carimbo e assinatura do responsável pela escola na folha OU declaração de matrícula escolar semestral anexada;\n• ATs sem conselho profissional: indicar nome completo e CPF na assinatura;\n• Nos casos de ABA/Denver, o coordenador também deverá assinar e carimbar o rodapé da folha;\n• Carimbo do profissional com registro de classe ou CBO correspondente;\n• Horários reais de início e término registrados com fidelidade;\n• Rasuras devem ser pontuais e devidamente justificadas no campo de observações;\n• Proibidas assinaturas recortadas, coladas ou imagens digitalizadas;\n• Seguir o modelo vigente e atualizado disponibilizado pela Unimed Natal."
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
          "Ao incorporar a percepção daqueles que vivenciam diariamente os impactos das intervenções terapêuticas, o checklist possibilita uma avaliação mais abrangente dos ganhos funcionais obtidos para além do ambiente clínico-terapêutico.",
          "Por meio de critérios objetivos e padronizados, permite avaliar a aquisição, manutenção e generalização de habilidades funcionais em diferentes contextos de vida, como os ambientes familiar, escolar e social, possibilitando a identificação de progressos, estagnações ou regressões no desenvolvimento do beneficiário e fornecendo indicadores consistentes sobre a efetividade das intervenções realizadas.",
          "Complementando essa avaliação, o Formulário de Auditoria Qualitativa para Acompanhamento Terapêutico Semestral (anexo 2) foi concebido como um instrumento de consolidação das informações clínicas e assistenciais necessárias à análise da pertinência e da continuidade do cuidado.",
          "O formulário reúne dados referentes ao diagnóstico, nível de suporte ou complexidade, agenda terapêutica, evolução clínica, plano terapêutico e identificação do profissional responsável, possibilitando uma visão ampliada do contexto assistencial do beneficiário.",
          "Além de subsidiar decisões relacionadas à manutenção, ampliação ou redirecionamento das intervenções, o documento fortalece a rastreabilidade das informações, a responsabilização técnica dos profissionais envolvidos e a transparência dos processos assistenciais.",
          "A utilização integrada desses instrumentos permite que a auditoria transcenda a análise exclusivamente documental e passe a incorporar indicadores de efetividade clínica e funcional.",
          "Enquanto o checklist fornece evidências objetivas relacionadas aos ganhos obtidos pelo beneficiário em diferentes domínios do desenvolvimento, o formulário qualitativo contextualiza esses resultados por meio da análise da evolução clínica, do planejamento terapêutico e das estratégias adotadas pela equipe assistencial. Essa complementaridade fortalece a tomada de decisão baseada em evidências e qualifica o acompanhamento longitudinal dos pacientes.",
          "Nesse modelo, o matriciamento do cuidado passa a contemplar não apenas a execução das intervenções, mas principalmente sua efetividade clínica, entendida como a produção de ganhos funcionais reais, progressivos e sustentáveis.",
          "A auditoria passa a priorizar evidências relacionadas ao impacto das terapias no cotidiano do beneficiário, considerando sua funcionalidade e participação nos ambientes familiar, escolar e social. Tal abordagem favorece a identificação precoce de inefetividade ou estagnação terapêutica, permitindo ajustes oportunos nos planos de cuidado e promovendo maior racionalidade na utilização dos recursos assistenciais.",
          "Dessa forma, os instrumentos desenvolvidos no âmbito do Programa TEAmparo consolidam um modelo de auditoria centrado em resultados, orientado por evidências do desenvolvimento infantil e comprometido com a efetividade clínica, a qualidade assistencial e a sustentabilidade do cuidado.",
          "Mais do que monitorar a execução dos serviços prestados, esse modelo busca assegurar que o investimento terapêutico seja traduzido em benefícios concretos, mensuráveis e sustentáveis para os beneficiários e suas famílias.",
          "Orientações sobre o preenchimento do Formulário de Auditoria Qualitativa:\n\nParecer – Evolução Clínica do Paciente: Este campo deverá apresentar uma síntese técnica da evolução observada durante o período. A descrição deve contemplar, sempre que possível:\n• evolução funcional;\n• habilidades desenvolvidas;\n• objetivos alcançados;\n• dificuldades persistentes;\n• barreiras identificadas;\n• adesão familiar;\n• comportamento durante as sessões.\n\nEvitar descrições genéricas como:\n• 'Paciente evoluindo.'\n• 'Continua em tratamento.'\n• 'Conduta Mantida.'\n\nA evolução deverá ser baseada em evidências clínicas e registros assistenciais.\n\nPlano Terapêutico do Paciente: Descrever o plano terapêutico vigente contendo:\n• objetivos gerais;\n• objetivos específicos;\n• habilidades que estão sendo trabalhadas;\n• estratégias terapêuticas utilizadas;\n• critérios de evolução;\n• metas previstas para o próximo período de acompanhamento."
        ]
      }
    ]
  },
  {
    id: "chap-5",
    number: 5,
    title: "Diretrizes Técnicas",
    introduction: "As Diretrizes e Normas técnicas deste Manual são fundamentadas em diretrizes científicas atualizadas, legislações vigentes, resoluções dos respectivos conselhos profissionais, literatura especializada e princípios éticos que regem a prática das terapias especializadas voltadas às pessoas neurodivergentes.\n\nA assistência especializada em saúde corresponde ao conjunto de ações e serviços destinados ao diagnóstico, tratamento, reabilitação, monitoramento e acompanhamento de condições clínicas que demandam atuação técnica diferenciada, multiprofissional e baseada em competências específicas (Psicologia, Terapia Ocupacional, Fonoaudiologia, Fisioterapia, Psicopedagogia, Nutrição, Psicomotricidade, Neuropediatria/Psiquiatria). Integra uma Rede de Atenção à Saúde (RAS) e atua de forma complementar e articulada à atenção primária.",
    illustrationType: "technical",
    imageSrc: "/illustrations/cap5.jpg",
    imageCaption: "Sala especializada de Terapia Ocupacional e Integração Sensorial com infraestrutura de segurança.",
    subsections: [
      {
        id: "sub-5-0",
        title: "Legislações Vigentes e Referenciais Normativos",
        content: [
          "O arcabouço normativo que fundamenta a assistência especializada contempla:"
        ],
        bullets: [
          "Constituição Federal de 1988 (Art. 196) — Direito à saúde e acesso integral ao cuidado;",
          "Estatuto da Criança e do Adolescente (Lei nº 8.069/1990) — Proteção integral e prioridade absoluta à infância e adolescência;",
          "Caderneta da Criança/2021 (Ministério da Saúde) — Parâmetros para vigilância do crescimento e desenvolvimento e sinais de alerta;",
          "Portaria GM/MS nº 1.526/2023 — Política Nacional de Atenção Integral à Saúde da Pessoa com Deficiência (PNAISPD);",
          "Lei nº 12.764/2012 — Política Nacional de Proteção dos Direitos da Pessoa com TEA;",
          "Lei nº 10.098/2000 (Lei da Acessibilidade) e Lei nº 13.146/2015 (Lei Brasileira de Inclusão – LBI);",
          "Lei nº 14.454/2022 — Critérios de cobertura assistencial e rol exemplificativo da ANS;",
          "Resoluções Normativas ANS nº 465/2021 e nº 539/2022 — Cobertura obrigatória de métodos e abordagens para TEA e transtornos do desenvolvimento global;",
          "Resolução ANVISA RDC nº 63/2011 e RDC nº 50/2002 — Boas práticas de funcionamento e projetos físicos de estabelecimentos de saúde;",
          "Linha de Cuidado para Pessoas com TEA (Ministério da Saúde, 2025) e Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF/OMS, 2003);",
          "Resoluções dos Conselhos Federais: CFP nº 10/2005 (Ética), nº 17/2022, nº 05/2025 e Nota Técnica CFP nº 23/2025 (ABA no TEA); ABPMC Nota Técnica nº 01/2025; CFFa nº 415/2012, nº 466/2015 e nº 656/2022; COFFITO nº 316/2006, nº 370/2009, nº 418/2011, nº 445/2014, nº 506/2019 e nº 562/2022."
        ]
      },
      {
        id: "sub-5-1",
        title: "5.1 Do Prontuário em Saúde e Prazos de Guarda",
        content: [
          "O prontuário de saúde constitui documento técnico-assistencial essencial, destinado ao registro sistemático, contínuo, cronológico e integrado das informações clínicas, terapêuticas e assistenciais. É o principal instrumento de comunicação interdisciplinar, indispensável para a segurança do paciente e a continuidade do cuidado.",
          "Todos os registros devem conter a identificação do profissional (nome completo, categoria, número de inscrição no conselho e carimbo), data e horário, com autoria e fidedignidade.",
          "Periodicidade de Atualização: Reavaliações funcionais, planos terapêuticos individualizados (PTI) e relatórios devem ser atualizados obrigatoriamente a cada 6 (seis) meses.",
          "Prazos de Guarda dos Registros (CFM nº 1.821/2007, Lei nº 13.787/2018 e LGPD):",
          "• Mínimo de 20 (vinte) anos para prontuários físicos em papel, contados do último registro assistencial;\n• Guarda PERMANENTE para prontuários eletrônicos/digitalizados."
        ]
      },
      {
        id: "sub-5-2",
        title: "5.2 Da Anamnese e Avaliação Inicial",
        content: [
          "A anamnese representa a construção inicial do raciocínio clínico, analisando dimensões biológicas, funcionais, cognitivas, emocionais, comportamentais e sociais.",
          "Prazo Institucional: O registro da anamnese multiprofissional deve estar finalizado e disponível para avaliação da auditoria em no máximo 10 (dez) dias úteis após o início das sessões do beneficiário na clínica."
        ]
      },
      {
        id: "sub-5-3",
        title: "5.3 Plano Terapêutico Individualizado (PTI)",
        content: [
          "O PTI é o instrumento central que define demandas, objetivos gerais e específicos, metas funcionais mensuráveis, indicadores de evolução, frequência dos atendimentos e responsáveis técnicos.",
          "• Prazo de Elaboração: Finalizado e disponível para análise em até 15 (quinze) dias úteis após o início dos atendimentos.",
          "• Compartilhamento Familiar: O PTI deve ser apresentado à família ou responsável legal em até 3 semanas, com registro de ciência em prontuário.",
          "• Periodicidade de Revisão: Reavaliado e atualizado no mínimo a cada 6 (seis) meses.",
          "• Em intervenções ABA e Denver: Deve conter repertórios avaliados, déficits e habilidades-alvo, critérios de aquisição/domínio, currículo de ensino, métricas evolutivas, planejamento de supervisões e orientações parentais."
        ]
      },
      {
        id: "sub-5-4",
        title: "5.4 Sobre o Registro das Evoluções nos Prontuários (6 Elementos Essenciais)",
        content: [
          "A evolução terapêutica diária deve contemplar obrigatoriamente os seguintes 6 tópicos:",
          "1. Identificação do atendimento: Data, horário, profissional responsável (registro e carimbo), local (clínica, domicílio, escola) e duração efetiva da sessão.\n2. Descrição objetiva da intervenção: Atividades executadas, recursos/materiais, técnicas/abordagens, estratégias do PTI e adaptações.\n3. Resposta do beneficiário à intervenção: Desempenho, engajamento, respostas comportamentais, reações sensoriais/emocionais e adesão.\n4. Desempenho funcional na sessão: Indicadores observáveis de aprendizagem, aquisição, manutenção ou generalização de habilidades.\n5. Intercorrências e fatores influenciadores: Eventos comportamentais, desorganizações, crises e condições contextuais/clínicas intervenientes.\n6. Registro de orientações: Recomendações fornecidas à família e estratégias para continuidade no ambiente domiciliar ou escolar."
        ]
      },
      {
        id: "sub-5-5",
        title: "5.5 Elementos Técnico-Assistenciais e Evidências em Intervenções Intensivas (ABA / Denver)",
        content: [
          "• Evidências e Gráficos: Coleta diária de dados dos programas aplicados, gráficos evolutivos e análise clínica qualificada (não apenas dados numéricos isolados).",
          "• Supervisão Técnica (ABPMC / CASP 2024): Parâmetro geral de 1h a 2h de supervisão para cada 10h de intervenção direta (10% a 20% da carga horária). O supervisor responde pela direção técnico-científica, revisão de metas e integridade metodológica.",
          "• Coordenação Clínica: Responsável pelo monitoramento operacional do caso, alinhamento interdisciplinar e comunicação direta com a família e escola.",
          "• Aplicador ou Assistente Terapêutico (AT): Atua sob supervisão contínua na implementação dos programas de ensino e coleta de dados. Não possui autonomia para diagnósticos, modificação de planos ou prescrições. Exerce função estritamente técnico-assistencial (não é cuidador ou empregado doméstico). Atividades de AVDs (higiene, banheiro, alimentação) só ocorrem quando previstas como meta funcional de ensino no PTI.",
          "• Gestão de Expectativas e Alinhamento Familiar: Envolvimento contínuo dos cuidadores para aplicação domiciliar consistente e comunicação imediata de intercorrências ou alterações medicamentosas."
        ]
      },
      {
        id: "sub-5-6",
        title: "5.6 Monitoramento do Cuidado e Reavaliações Periódicas",
        content: [
          "Os dados da avaliação inicial atuam como linha de base (baseline). O prestador deve realizar reavaliações periódicas no intervalo de 3 a 6 meses para comparar ganhos funcionais, revisar objetivos do PTI, garantir o uso racional de recursos e fundamentar tecnicamente a continuidade ou o planejamento de alta."
        ]
      },
      {
        id: "sub-5-7",
        title: "5.7 Da Segurança do Paciente",
        content: [
          "Ações essenciais do serviço de saúde: identificação correta do paciente, controle de riscos e prevenção de acidentes, adequação ergonômica de brinquedos/móveis, POP de manejo de crises, capacitação em primeiros socorros, sigilo LGPD, notificação de incidentes e coordenação interdisciplinar contínua."
        ]
      },
      {
        id: "sub-5-8",
        title: "5.8 Critérios Fundamentais para Ambientes Terapêuticos e Acessibilidade (NBR 9050 / ANVISA)",
        content: [
          "A estrutura física dos estabelecimentos deve integrar os preceitos de acessibilidade da NBR 9050 e da RDC nº 50/2002 e RDC nº 63/2011 da ANVISA:",
          "• Conforto Acústico: Minimização de ruídos externos e de salas vizinhas com isolamento eficiente para regulação sensorial;\n• Organização e Previsibilidade Espacial: Fluxos de circulação claros e intuitivos;\n• Espaços de Autorregulação: Áreas de descompressão temporária e recuperação sensorial;\n• Setorização Funcional: Delimitação clara de salas por especialidade;\n• Organização Sensorial: Níveis controlados de iluminação e estímulos visuais;\n• Segurança e Proteção: Cantos arredondados ou protetores de quina, protetores em todas as tomadas, pisos antiderrapantes e laudo do Corpo de Bombeiros;\n• Recepção e Espera: Mobiliário confortável, lúdico e acessível;\n• Instalações Sanitárias e Vestiários: Banheiros adaptados para PCD, sanitários infantis na altura adequada, fraldário equipado e chuveiro de apoio emergencial;\n• Áreas de Apoio: Área de higienização de materiais com bancada e pia, DML para guarda de saneantes, áreas administrativas e copa para colaboradores."
        ]
      },
      {
        id: "sub-5-9",
        title: "5.9 Recursos Terapêuticos e Equipamentos por Especialidade",
        content: [
          "• Salas para Desenvolvimento de Competências: Treinamento de habilidades socioemocionais, psicoeducação e reuniões multiprofissionais.",
          "• Materiais Lúdicos com Selo do INMETRO: Jogos pedagógicos, brinquedos adaptados, materiais de motricidade fina/grossa, livros adaptados, tatames (mínimo 1cm espessura) com rotina de higienização e manutenção.",
          "• Salas de Fisioterapia e Psicomotricidade: Barras paralelas, bolas de Bobath/suíças, faixas elásticas, tatames (mínimo 3cm espessura), pranchas de equilíbrio, mini cama elástica, escadas terapêuticas, esteira ergométrica e espelhos de biofeedback.",
          "• Ginásios de Terapia Ocupacional com Integração Sensorial (ABIS): Dimensão mínima de 20 m² a 30 m² para 2 terapeutas, pé-direito alto (mínimo 2,80 m), piso 100% coberto por tatames de 30 mm (3 cm) contínuos ou colchonetes de proteção, trilhos com mosquetões de alta resistência e destorcedores 360º (proibido o uso de correntes), variedade mínima de 3 equipamentos suspensos (plataforma circular/retangular, rede de lycra, pneu, swing, trapézio) com espaço livre de 1 metro entre eles, e equipamentos de solo (almofadões, túneis, cordas, boomerang, objetos ponderados).",
          "• Recursos para Método PediaSuit / TheraSuit: Sala climatizada ampla e acessível, Gaiola de Habilidades com jogo de 6 pesos, 2 roldanas, pegaduras, 10 cordas rapel, 12 bungees (2 de 1,20m, 8 de 1m, 2 de 50cm), botas de couro, cinto de couro, suportes de cotovelo e tornozelo, 24 ganchos S, 12 faixas de suspensão, cinto de 8 pontos, paraquedas, vestes de tamanhos XXS a XL, barras paralelas, escadas e rampas terapêuticas."
        ]
      }
    ]
  }
];
