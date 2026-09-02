import { Chapter, TissGlosaCode } from '../types';

export interface QualificationRequirement {
  area: string;
  requirements: string;
}

export const qualificationTable: QualificationRequirement[] = [
  {
    area: "Fonoaudiologia com Linguagem",
    requirements: "Certificado de graduação, pós-graduação em linguagem + Certidão de regularidade do conselho de classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fonoaudiologia com PECS",
    requirements: "Certificado de graduação FONO; Curso em PECS nível I, com selo da PECS BRAZIL – CH 13 horas; Certidão de regularidade do conselho de classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fonoaudiologia com PROMPT",
    requirements: "Certificado de graduação FONO; Workshop Introdutório do PROMPT (ofertado pelo PROMPT Institute); Certidão de regularidade do conselho de classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fonoaudiologia com PADOVAN",
    requirements: "Certificado de graduação FONO; certidão de registro ativo no conselho; Módulos I, II, III, IV e V do curso do método Padovan. Em caso de ter apenas alguns módulos e não todos, é necessário comprovar que tem supervisão por terapeuta PADOVAN com a certificação completa; Certidão de regularidade do conselho de classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Terapia Ocupacional com Integração Sensorial (IS)",
    requirements: "Certificado de graduação TO; Curso introdutório/básico de IS carga horária mínima de 100h + Certidão de regularidade do conselho de classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Terapia Ocupacional - PediaSuit",
    requirements: "Certificado de graduação TO, Curso básico PediaSuit 32h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Terapia Ocupacional - Therasuit",
    requirements: "Certificado de graduação TO, Curso básico Therasuit 40h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Terapia Ocupacional - Bobath",
    requirements: "Certificado de graduação TO, Curso Básico 285h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Psicomotricidade",
    requirements: "Certificado de graduação profissional da área da saúde + Pós-graduação em psicomotricidade + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Psicopedagogia",
    requirements: "Certificado de graduação profissional da saúde/educação + pós-graduação em psicopedagogia + certidão de regularidade do Conselho de Classe (sendo profissional da saúde); Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Psicologia TCC",
    requirements: "Diploma de graduação psicologia, Pós-graduação em terapia cognitivo comportamental + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "ABA (Supervisor)",
    requirements: "Certificado de graduação profissional da saúde/educação - Mestrado em Análise do Comportamento + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Coordenador ABA (Analista)",
    requirements: "Certificado de graduação na área da saúde/educação; Cursos na área de ABA + Pós-graduação em Análise do comportamento aplicada + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "AT ABA",
    requirements: "Declaração de matrícula em graduação na área da saúde ou educação; Curso de Aplicador ABA 40h."
  },
  {
    area: "Terapia Alimentar",
    requirements: "Diploma em Nutrição + Cursos na área de terapia alimentar e seletividade alimentar + certidão de regularidade do Conselho de Classe."
  },
  {
    area: "Denver (Supervisor)",
    requirements: "Certificado de graduação profissional da saúde/educação + Curso avançado do ESDM - Mind Institute + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Coordenador Denver",
    requirements: "Certificado de graduação profissionais da saúde/educação + Curso Introdutório do ESDM - Mind Institute (validade de 3 anos) + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "AT DENVER",
    requirements: "Declaração de matrícula em graduação na área da saúde ou educação; Curso de Aplicador Denver 40h."
  },
  {
    area: "Musicoterapeuta",
    requirements: "Graduação na área da saúde e Pós-graduação em Musicoterapia + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fisioterapia Motora - TEA",
    requirements: "Graduação em fisioterapia + certidão de regularidade do CREFITO + curso básico de manejo de comportamento, carga horária mínima 40h; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fisioterapia - PediaSuit",
    requirements: "Graduação em fisioterapia + Curso básico PediaSuit 32h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fisioterapia - Therasuit",
    requirements: "Graduação em fisioterapia + Curso básico Therasuit 40h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "Fisioterapia - Bobath",
    requirements: "Graduação em fisioterapia, Curso Básico de Bobath de 285h + certidão de regularidade do Conselho de Classe; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  },
  {
    area: "DIR-Floortime",
    requirements: "Certificado de formação em DIR-Floortime, sendo exigido, no mínimo, o nível 201 para certificações emitidas pelo ICDL ou o nível 200 para certificações emitidas pela Greenspan; Diploma de graduação em área da saúde; Certidão de Regularidade Profissional vigente; Declaração de experiência profissional (CLT ou PJ) ou de estágio supervisionado, contendo período e descrição das atividades realizadas."
  }
];

export const codeGlosaTable: TissGlosaCode[] = [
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
  { code: "3168", description: "Assinatura digital inválida ou não enviada" },
  { code: "5050", description: "Valor informado inválido" },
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
    introduction: "A qualificação profissional é um elemento crítico de garantia de qualidade, pois assegura que as intervenções terapêuticas sejam realizadas por profissionais tecnicamente capacitados, com formação adequada, atualização contínua e atuação alinhada às melhores evidências científicas, impactando diretamente a segurança do cuidado e os desfechos clínicos dos beneficiários.\n\nLogo, é fundamental que a operadora de saúde seja devidamente informada sobre qualquer alteração relacionada a esse quadro profissional. Essa atualização é essencial para garantir a transparência, a segurança dos processos assistenciais e a adequada gestão dos atendimentos prestados aos beneficiários. Dessa forma, sempre que houver inclusão, desligamento ou qualquer modificação nos dados cadastrais dos profissionais vinculados à clínica, a operadora deverá ser comunicada de forma tempestiva, com a devida atualização do cadastro.\n\nAs certificações e qualificação técnica é um pilar indispensável para garantir segurança assistencial, efetividade clínica, fidelidade aos modelos terapêuticos e conformidade ética e regulatória.",
    illustrationType: "qualification",
    imageSrc: "/illustrations/cap12.jpg",
    imageCaption: "Especialistas certificados e critérios mínimos de qualificação profissional.",
    subsections: [
      {
        id: "sub-12-1",
        title: "12.1 Sobre os Critérios Mínimos de Qualificação Profissional nas Terapias Especializadas",
        content: [
          "Para a validação e credenciamento técnico dos profissionais que atuam na rede de assistência às pessoas neurodivergentes, a Unimed Natal estabelece requisitos mínimos documentais e formativos para cada área terapêutica (Fonoaudiologia, Terapia Ocupacional com Integração Sensorial, PediaSuit, Therasuit, Bobath, Psicomotricidade, Psicopedagogia, Psicologia TCC, ABA, Denver, Musicoterapia, Fisioterapia e DIR-Floortime)."
        ]
      }
    ]
  },
  {
    id: "chap-13",
    number: 13,
    title: "Diretriz sobre Cobertura de Métodos e Abordagens Terapêuticas",
    introduction: "A regulação das terapias especializadas voltadas ao neurodesenvolvimento na Unimed Natal fundamenta-se estritamente nas melhores evidências científicas disponíveis e nas diretrizes normativas estabelecidas pela Agência Nacional de Saúde Suplementar (ANS), especialmente na Resolução Normativa nº 539/2022.\n\nConforme disposto na RN nº 539/2022, que estabelece a referência básica para a cobertura assistencial mínima obrigatória dos planos privados de assistência à saúde, não há previsão de cobertura para atendimento terapêutico realizado fora de estabelecimentos de saúde. Dessa forma, a assistência é ofertada no âmbito clínico, por meio da rede especializada de clínicas credenciadas à Unimed Natal.\n\nÉ importante destacar que os resultados terapêuticos não decorrem exclusivamente da aplicação de um método específico, mas da integração de diferentes estratégias e técnicas, implementadas de forma coordenada pelas diversas especialidades envolvidas no cuidado, conforme as necessidades identificadas para cada paciente.\n\nNo que se refere à utilização de estratégias terapêuticas em ambientes naturais, tanto a Análise do Comportamento Aplicada (ABA) quanto o Modelo Denver de Intervenção Precoce reconhecem a importância da participação ativa dos pais e cuidadores no processo terapêutico. Nesse contexto, os responsáveis devem ser orientados e capacitados pela equipe que acompanha a criança, por meio de programas estruturados de treinamento parental, amplamente respaldados pela literatura científica e pela tecnologia comportamental.",
    illustrationType: "coverage",
    imageSrc: "/illustrations/cap13.jpg",
    imageCaption: "Cobertura integrada de métodos e abordagens baseadas em evidências científicas.",
    subsections: [
      {
        id: "sub-13-1",
        title: "13.1 Evidências Científicas e Eficácia do Treinamento Parental",
        content: [
          "Diversas revisões sistemáticas da literatura analisaram os efeitos das intervenções mediadas por pais em crianças com Transtorno do Espectro Autista (TEA) e outros transtornos do desenvolvimento (ANDRADE et al., 2016; MCCONACHIE et al., 2007; OONO; HONEY; MCCONACHIE, 2013), bem como a validade social dos resultados obtidos (GEROW et al., 2018).",
          "De modo geral, os estudos apontam benefícios significativos, incluindo melhora na qualidade das interações entre pais e filhos, redução dos níveis de estresse e sintomas depressivos maternos, além do aumento do conhecimento dos pais acerca das características do transtorno e das estratégias de manejo adequadas."
        ]
      }
    ]
  },
  {
    id: "chap-14",
    number: 14,
    title: "Sobre as Não Conformidades",
    introduction: "As não conformidades são caracterizadas como situações, condutas, registros ou procedimentos executados em desacordo com os parâmetros técnicos, normativos, regulatórios, contratuais e assistenciais estabelecidos, podendo comprometer a segurança, a efetividade e a qualidade da assistência prestada ao beneficiário.\n\nNo contexto da saúde e da auditoria assistencial, as não conformidades podem envolver falhas administrativas, assistenciais, técnicas, operacionais ou documentais que impactem a qualidade do atendimento, a segurança do beneficiário, a rastreabilidade das informações, a conformidade dos processos e a adequada comprovação dos serviços executados.\n\nA identificação de não conformidades poderá resultar na adoção de medidas corretivas como glosas e/ou educativas. Quando houver impossibilidade de comprovação da execução adequada do atendimento ou descumprimento dos critérios estabelecidos, as não conformidades poderão ensejar glosas totais ou parciais dos procedimentos apresentados para faturamento, sem prejuízo de outras medidas administrativas cabíveis.\n\nDessa forma, é fundamental que os prestadores e seus profissionais observem e cumpram integralmente as normas, diretrizes, fluxos operacionais e orientações descritos neste Manual de Boas Práticas. A adesão a esses requisitos contribui para a qualidade da assistência, a segurança dos beneficiários, a conformidade regulatória e a adequada validação dos serviços prestados.",
    illustrationType: "nonconformity",
    imageSrc: "/illustrations/cap14.jpg",
    imageCaption: "Auditoria de conformidade: rastreabilidade e integridade dos registros assistenciais.",
    subsections: [
      {
        id: "sub-14-1",
        title: "14.1 Não Conformidades Mais Comuns",
        content: [
          "Estão classificadas em três macro-âmbitos de ocorrência clínica:"
        ],
        bullets: [
          "A. Registros Assistenciais e Documentais:\n• Ausência de carimbo e/ou assinatura do profissional executante;\n• Falta de assinatura do responsável legal;\n• Ausência de preenchimento de dados básicos nas frequências e evoluções terapêuticas;\n• Ausência de evidência da realização do atendimento;\n• Ausência de evolução descritiva terapêutica;\n• Registros de evolução integralmente copiados e repetidos em diferentes datas, sem individualização do atendimento;\n• Divergência de informações entre frequência, evolução terapêutica e horários registrados;\n• Frequências com rasuras que comprometam a confiabilidade das informações;\n• Alteração do modelo padrão de frequência estabelecido pela operadora;\n• Preenchimento de duas folhas de frequência para o mesmo atendimento;\n• Identificação inconsistente do beneficiário nos registros da biometria;\n• Registros realizados em lápis grafite;\n• Justificativas insuficientes no sistema de biometria facial.",
          "B. Execução e Rastreabilidade dos Atendimentos:\n• Execução de terapias sem comprovação adequada do atendimento;\n• Terapias realizadas fora do horário permitidos da operadora de saúde;\n• Execução de terapias em finais de semana e feriados sem autorização prévia;\n• Foto da biometria facial realizada fora do ambiente terapêutico;\n• Tempo da realização da terapia inferior ao acordado;\n• Sessões executadas em dias sem atendimento efetivo;\n• Quantidade de sessões realizadas inferior à quantidade cobrada;\n• Cobrança em duplicidade;\n• Excedente de carga horária diária ou semanal;\n• Sessões de terapias não intensivas realizadas de forma consecutiva acima do permitido, gerando sobrecarga terapêutica;\n• Frequências preenchidas por profissionais distintos para o mesmo horário de atendimento;\n• Execução de múltiplas terapias em uma única guia;\n• Execução divergente com o horário da terapia;\n• Responsáveis assinando frequências fora do momento real do atendimento;\n• Local de atendimento incompatível ou inadequado para a execução terapêutica.",
          "C. Processo Assistencial e Terapêutico:\n• Cobrança de terapia individual com execução prática em grupo;\n• Ausência de plano terapêutico;\n• Ausência de avaliação inicial;\n• Ausência de relatório de acompanhamento terapêutico;\n• Ausência de treinamento e/ou orientação parental;\n• Ausência de comprovação de coordenação e/ou supervisão nas terapias ABA e Denver;\n• Ausência de evidências da aplicação de métricas ABA/DENVER ou apresentação de justificativas incoerentes."
        ]
      }
    ]
  },
  {
    id: "chap-15",
    number: 15,
    title: "Sobre os Processos de Glosas",
    introduction: "O que é uma glosa?\nDe acordo com Rodrigues, Peroca e Jericó (2004), a glosa pode ser definida como o não pagamento, total ou parcial, por parte das operadoras de planos de saúde, de itens que apresentem inconsistências, incoerências ou estejam em desacordo com os contratos e acordos administrativos estabelecidos.\n\nNa prática, a glosa ocorre quando determinado procedimento, atendimento ou registro não atende aos critérios previstos em contrato, normas técnicas, protocolos assistenciais ou regras operacionais da operadora de saúde.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap15.jpg",
    imageCaption: "Processos e modalidades de glosas: conciliação e liquidação financeira transparente.",
    subsections: [
      {
        id: "sub-15-1",
        title: "15.1 Modalidades de Glosas Operacionais",
        content: [
          "• O que é uma glosa parcial? A glosa parcial ocorre quando apenas uma parte do valor cobrado por um procedimento, atendimento ou conta assistencial é recusada pela operadora de saúde, enquanto o restante permanece autorizado para pagamento. Isso significa que o serviço foi reconhecido de forma parcial, porém algum item apresentou inconsistência, inadequação ou não conformidade durante a análise da auditoria.",
          "• O que é uma glosa total? A glosa total ocorre quando o atendimento ou procedimento não é validado integralmente pela auditoria, resultando no não pagamento da conta relacionada ao serviço prestado. Geralmente, isso acontece quando são identificadas inconsistências, irregularidades ou não conformidades que comprometem a comprovação e a confiabilidade do atendimento realizado. Essas situações podem envolver divergências nos registros, ausência de documentação obrigatória ou falhas que impossibilitem a validação adequada do processo assistencial como um todo."
        ]
      }
    ]
  },
  {
    id: "chap-16",
    number: 16,
    title: "Codificações por Motivos de Glosas",
    introduction: "As codificações por motivos de glosa são padronizadas pela ANS (Agência Nacional de Saúde Suplementar) por meio da Tabela 38 – Terminologia de Mensagens, Glosas e Negativas, sendo classificados em três categorias:\n\n• Glosas Administrativas – relacionadas a inconsistências cadastrais, documentais ou de faturamento.\n• Glosas Técnicas – decorrentes de divergências na assistência prestada, auditoria ou critérios técnicos.\n• Glosas Lineares – aplicadas proporcionalmente a todos os itens da cobrança, conforme regras contratuais ou negociações estabelecidas.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap16.jpg",
    imageCaption: "Tabela 38 Padrão TISS / ANS: codificação estruturada de motivos de glosa.",
    subsections: [
      {
        id: "sub-16-1",
        title: "16.1 Códigos De Glosa Tabela 38 e Parametrização Unimed Natal",
        content: [
          "A Unimed Natal utiliza os códigos padronizados da Tabela 38 da ANS e códigos de parametrização assistencial (CM) para fundamentar suas notificações de auditoria."
        ]
      }
    ]
  },
  {
    id: "chap-17",
    number: 17,
    title: "Processos de Contestação ou Recurso de Glosas",
    introduction: "Após a aplicação de uma glosa, o prestador credenciado ou não credenciado, poderá contestar os itens glosados, apresentando justificativas e documentos que comprovem a regularidade do atendimento realizado. Esse é o momento em que o prestador exerce seu direito de defesa em relação às glosas aplicadas.\n\nOs recursos de glosa são analisados por equipes de auditoria técnica e administrativa, conforme a natureza de cada contestação. Esse processo tem como objetivo garantir transparência, segurança e revisão criteriosa das informações assistenciais e administrativas, permitindo a reavaliação de possíveis inconsistências identificadas durante a auditoria.",
    illustrationType: "glosa",
    imageSrc: "/illustrations/cap17.jpg",
    imageCaption: "Processos de contestação e recurso de glosas com evidências técnicas fundamentadas.",
    subsections: [
      {
        id: "sub-17-1",
        title: "17.1 Prazo para Recurso de Glosa",
        content: [
          "O prazo para apresentação do recurso de glosa corresponde ao período definido pela operadora de saúde, em conformidade com a agência nacional de saúde suplementar, para que o prestador possa contestar os itens glosados, mediante envio de justificativas e documentos comprobatórios.",
          "• Prestadores credenciados: Esse prazo segue as condições estabelecidas em contrato.",
          "• Prestadores não credenciados à Unimed Natal: O prazo para apresentação do recurso é de 30 (trinta) dias corridos, contados a partir da data do pagamento.",
          "Após esse período, não havendo manifestação do prestador, a glosa será considerada aceita, encerrando-se o processo de forma definitiva.",
          "Por isso, é fundamental que o recurso seja apresentado dentro do prazo previsto e acompanhado da documentação necessária, garantindo a adequada análise técnica e administrativa das informações pela auditoria."
        ]
      },
      {
        id: "sub-17-2",
        title: "17.2 Orientações Sobre o Recurso De Glosa",
        content: [
          "Ressalta-se a importância de que todo recurso de glosa seja encaminhado com justificativa clara quanto à discordância da glosa aplicada, acompanhado dos documentos e evidências que sustentem as informações apresentadas.",
          "Entre os documentos que podem subsidiar a análise, destacam-se: capturas de tela, relatórios, prontuários, comprovantes de atendimento, registros de evolução terapêutica, evidências de falhas sistêmicas, evidência das instabilidades relacionadas à internet ou à rede elétrica, além de outros documentos pertinentes à situação apresentada.",
          "Nos casos de inconsistências relacionadas à execução da biometria facial, os atendimentos somente poderão ser validados mediante apresentação de recurso de glosa devidamente fundamentados. Para isso, é indispensável a comprovação da impossibilidade de realização do procedimento, por meio de evidências que demonstrem, por exemplo, falhas no fornecimento de energia elétrica, instabilidades nos serviços de internet ou intercorrências sistêmicas que tenham impactado a utilização da biometria.",
          "A adequada documentação dessas ocorrências é essencial para garantir a rastreabilidade das informações, a transparência dos processos e a análise assertiva por parte da auditoria."
        ]
      }
    ]
  }
];
