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
    risk: "Falhas Críticas no Registro Biométrico (Hardware/Software do Prestador)",
    impact: "Geração massiva de glosas CM100 e sobrecarga do setor de recursos de glosa.",
    mitigation: "Manutenção preventiva de dispositivos móveis corporativos da clínica, treinamento de reciclagem bimestral para a equipe de recepção e terapeutas sobre o uso do aplicativo, e ativação imediata do fluxo de contingência documental."
  },
  {
    risk: "Intercorrências Clínicas ou Sensoriais Severas durante a Sessão",
    impact: "Interrupção abrupta da terapia, risco à integridade física e necessidade de suporte médico.",
    mitigation: "Acionamento imediato do Protocolo de Manejo Seguro de Crise, isolamento protetivo do paciente, notificação imediata aos responsáveis legais e registro compulsório do evento adverso em prontuário no mesmo dia da ocorrência."
  }
];

export const requirementsEvaluated: RequirementItem[] = [
  {
    title: "1. A clínica oferece canais de comunicação acessíveis para pessoas neurodivergentes?",
    importance: "A clínica deve promover uma comunicação acessível, acolhedora e eficiente com os beneficiários e seus familiares, especialmente no contexto do atendimento a crianças neurodivergentes. Mais do que transmitir informações técnicas, os canais de comunicação devem favorecer a escuta ativa, o suporte contínuo e o fortalecimento do vínculo entre a equipe assistencial e a família, contribuindo para maior segurança, confiança e participação no processo terapêutico. Para isso, é importante que a clínica disponha de canais presenciais e digitais de fácil acesso, além de manter uma comunicação clara, organizada e humanizada. A padronização da identidade visual institucional, incluindo documentos, redes sociais e ambiente físico, bem como a identificação adequada dos colaboradores, também contribuem para transmitir profissionalismo, organização e credibilidade.",
    evidence: [
      "Canais de atendimento disponíveis e divulgados (telefone, WhatsApp, e-mail, recepção, redes sociais ou aplicativos);",
      "Protocolos ou fluxos internos de comunicação com familiares e beneficiários;",
      "Materiais informativos com linguagem acessível e organizada;",
      "Registros de orientações fornecidas às famílias;",
      "Existência de recursos de comunicação alternativa ou adaptada, quando necessário;",
      "Identificação visual padronizada da clínica em documentos, recepção, ambientes e redes sociais;",
      "Utilização de crachás, uniformes ou identificação funcional dos colaboradores;",
      "Pesquisas de satisfação ou registros de escuta e acolhimento familiar;",
      "Evidências de treinamento da equipe sobre comunicação humanizada e acolhimento;",
      "Ambientes com sinalização clara e acessível para beneficiários e responsáveis."
    ]
  },
  {
    title: "2. A clínica possui processo estruturado para acompanhamento da satisfação dos clientes e gestão das manifestações recebidas?",
    importance: "O monitoramento contínuo da satisfação dos beneficiários e familiares contribui para a qualificação da assistência, fortalecimento do vínculo com a clínica e melhoria contínua dos serviços prestados. A gestão adequada de dúvidas, sugestões, reclamações, elogios e denúncias permite identificar oportunidades de aprimoramento, apoiar a tomada de decisão da gestão e promover maior transparência, acolhimento e resolutividade nas demandas apresentadas pelos clientes.",
    evidence: [
      "Pesquisas de satisfação aplicadas aos beneficiários e familiares;",
      "Formulários físicos ou digitais para registro de manifestações;",
      "Relatórios ou indicadores de satisfação;",
      "Fluxo institucional para recebimento, análise e resposta das manifestações;",
      "Registros de reclamações, sugestões, elogios ou denúncias;",
      "Definição de canais oficiais de comunicação com os clientes;",
      "Evidências de acompanhamento e tratativa das demandas recebidas;",
      "Planos de ação ou melhorias implementadas a partir dos feedbacks;",
      "Registro de prazos e devolutivas realizados aos clientes;",
      "Atas de reunião ou discussões internas sobre satisfação e qualidade assistencial."
    ]
  },
  {
    title: "3. A clínica adota comunicação clara, acessível e adaptada às necessidades dos pacientes e acompanhantes, incluindo recursos de comunicação alternativa quando necessário?",
    importance: "A comunicação efetiva é fundamental para promover acolhimento, compreensão, segurança e fortalecimento do vínculo entre equipe, beneficiário e família. Em atendimentos voltados a pessoas com TEA e outras condições do neurodesenvolvimento, é essencial que os profissionais adaptem sua abordagem comunicativa às necessidades individuais de cada paciente, utilizando linguagem clara, acessível e recursos que favoreçam a compreensão e participação no processo terapêutico. Além disso, estratégias de comunicação adaptada contribuem para uma assistência mais humanizada, inclusiva e segura.",
    evidence: [
      "Materiais visuais de apoio à comunicação (PECS, pranchas de comunicação, rotinas visuais, pictogramas);",
      "Recursos de comunicação alternativa e aumentativa utilizados na assistência;",
      "Registros de treinamentos da equipe sobre comunicação acessível e manejo de pacientes com TEA;",
      "Protocolos ou orientações institucionais sobre comunicação adaptada;",
      "Anotações em prontuário sobre estratégias de comunicação utilizadas com o beneficiário;",
      "Materiais informativos adaptados para pacientes e familiares;",
      "Disponibilidade de recursos de acessibilidade comunicacional, quando necessário;",
      "Observação prática da abordagem comunicativa realizada pela equipe durante os atendimentos."
    ]
  },
  {
    title: "4. A clínica dispõe de fluxo institucional para comunicação de situações de violência, negligência ou violação de direitos envolvendo crianças e adolescentes junto ao Conselho Tutelar, Polícia Civil e demais órgãos da rede de proteção?",
    importance: "A existência de um procedimento formal para identificação, registro e notificação de suspeitas ou confirmações de violação dos direitos da criança e do adolescente é fundamental para garantir a proteção integral dos pacientes atendidos pela clínica, especialmente no contexto do TEA, em que muitas crianças podem apresentar maior vulnerabilidade e dificuldade de comunicação. Essa diretriz assegura que a equipe atue de forma ética, responsável e alinhada ao Estatuto da Criança e do Adolescente (ECA), promovendo a prevenção de negligência, violência, abuso ou qualquer forma de violação de direitos, além de fortalecer a articulação com a rede de proteção e os órgãos competentes.",
    evidence: [
      "Formulários padronizados de notificação interna para registro inicial da suspeita ou ocorrência;",
      "POP (Procedimento Operacional Padrão) de protocolo de notificação de violações;",
      "Registros de notificações e documentos de encaminhamento para Conselho Tutelar/Polícia Civil (com dados sensíveis anonimizados);",
      "Plano de capacitação continuada com cronograma anual sobre violência, negligência, escuta protegida e ECA;",
      "Registro de acolhimento e escuta qualificada de vítimas e familiares;",
      "Indicadores assistenciais e de qualidade (número de notificações, tempo de encaminhamento e acompanhamento);",
      "Pareceres ou acompanhamento do serviço social e psicologia no suporte aos casos."
    ]
  },
  {
    title: "5. A clínica possui processo estruturado de acolhimento e orientação aos pais e/ou responsáveis após a confirmação do diagnóstico do beneficiário?",
    importance: "O momento após o diagnóstico costuma ser marcado por dúvidas, inseguranças e necessidade de direcionamento por parte das famílias. Nesse contexto, é fundamental que a clínica ofereça acolhimento qualificado, escuta ativa e orientações claras sobre o processo terapêutico, favorecendo maior compreensão sobre o diagnóstico, fortalecimento do vínculo com a equipe e participação ativa da família no cuidado e no acompanhamento do beneficiário.",
    evidence: [
      "Plano de acolhimento terapêutico estruturado para famílias pós-diagnóstico;",
      "POP (Procedimento Operacional Padrão) do fluxo de acolhimento após o diagnóstico;",
      "Cartilhas, folhetos, vídeos ou materiais educativos direcionados aos responsáveis;",
      "Registros de orientações iniciais realizadas com as famílias;",
      "Cronograma ou registros de grupos de apoio, rodas de conversa ou encontros familiares;",
      "Lista de presença em atividades de acolhimento, quando houver;",
      "Registros em prontuário relacionados ao acolhimento e às orientações fornecidas;",
      "Protocolos internos de acompanhamento familiar após o diagnóstico;",
      "Evidências de ações voltadas ao suporte e adaptação da família ao processo terapêutico."
    ]
  },
  {
    title: "6. Existe processo estruturado de escuta qualificada das demandas familiares, com potencial de interferir na organização e sistematização dos atendimentos?",
    importance: "A escuta ativa das famílias é fundamental para fortalecer o vínculo entre instituição, usuário e rede de apoio, possibilitando um atendimento mais humanizado, integral e alinhado às necessidades reais do público atendido. A inclusão das demandas familiares contribui para a melhoria da comunicação, favorece a adesão às propostas de cuidado e amplia a efetividade das ações desenvolvidas pela equipe.",
    evidence: [
      "Prontuários ou registros de atendimento contendo anotações sobre demandas familiares identificadas e as estratégias adotadas pela equipe;",
      "Procedimento Operacional Padrão (POP) relacionado à escuta ativa, acolhimento e integração das demandas familiares no processo de atendimento;",
      "Registros de treinamentos, capacitações ou ações educativas realizadas com a equipe sobre escuta ativa, comunicação interpessoal e relacionamento com famílias;",
      "Relatórios de acompanhamento familiar;",
      "Registros de reuniões ou atendimentos realizados com familiares;",
      "Instrumentos de avaliação de satisfação ou escuta das famílias."
    ]
  },
  {
    title: "7. A clínica desenvolve ou participa de ações de conscientização e inclusão social relacionadas ao TEA e outras condições do neurodesenvolvimento?",
    importance: "A promoção de ações de conscientização contribui para ampliar o conhecimento da sociedade sobre o TEA, reduzir barreiras sociais e fortalecer a inclusão de crianças atípicas nos diferentes contextos sociais, educacionais e comunitários. Além disso, iniciativas educativas e projetos sociais reforçam o compromisso da clínica com a humanização, a responsabilidade social e a construção de ambientes mais acolhedores, acessíveis e inclusivos para os beneficiários e suas famílias.",
    evidence: [
      "Publicações em redes sociais, sites institucionais ou campanhas educativas sobre TEA e inclusão;",
      "Fotos, vídeos ou registros de participação em eventos, palestras ou ações comunitárias;",
      "Projetos sociais promovidos ou apoiados pela clínica;",
      "Parcerias formalizadas com escolas, ONGs, associações ou outras instituições;",
      "Cronograma ou planejamento de campanhas e ações de conscientização;",
      "Registros de reuniões internas sobre planejamento de ações sociais e educativas;",
      "Materiais educativos produzidos para a comunidade e familiares;",
      "Participação da equipe em eventos voltados à inclusão e conscientização;",
      "Certificados, declarações ou documentos relacionados às ações desenvolvidas."
    ]
  },
  {
    title: "8. Realiza Melhorias e demonstra as melhorias alcançadas a partir das manifestações recebidas dos clientes?",
    importance: "A clínica deve evidenciar seu compromisso com a melhoria contínua e a valorização do feedback dos clientes. É essencial que demonstre exemplos claros de melhorias implementadas a partir das manifestações recebidas pelos clientes.",
    evidence: [
      "Relatórios de análise de feedback com planos de ação e resultados das melhorias;",
      "Atas de reuniões com discussões sobre manifestações de clientes e decisões de melhoria;",
      "Documentos de alteração de processos comprovando a implementação de melhorias."
    ]
  },
  {
    title: "9. A clínica possui processo estruturado para monitoramento da assiduidade dos pacientes e gestão das faltas, incluindo orientações aos responsáveis conforme as diretrizes institucionais?",
    importance: "O acompanhamento da assiduidade é fundamental para garantir a continuidade do cuidado, a efetividade das intervenções terapêuticas e a adequada execução do plano terapêutico do beneficiário. O monitoramento sistemático das faltas permite identificar situações de baixa adesão, abandono ou irregularidade nos atendimentos, possibilitando intervenções precoces junto às famílias e maior alinhamento com os objetivos assistenciais e institucionais.",
    evidence: [
      "Termo de compromisso, contrato ou documento institucional com orientações sobre assiduidade;",
      "Controle de frequência e registros de faltas dos pacientes;",
      "Sistema, planilha ou indicador de monitoramento de assiduidade;",
      "Registros de contato ou notificações realizadas aos responsáveis em casos de faltas consecutivas;",
      "POP (Procedimento Operacional Padrão) relacionado ao gerenciamento de faltas e abandono terapêutico;",
      "Fluxo institucional para acompanhamento da adesão ao tratamento;",
      "Registros em prontuário relacionados às orientações fornecidas às famílias sobre frequência terapêutica;",
      "Indicadores ou relatórios de acompanhamento da adesão dos beneficiários aos atendimentos;",
      "Evidências de ações realizadas para prevenção de abandono terapêutico."
    ]
  },
  {
    title: "10. A clínica possui processo definido para comunicação de incidentes aos familiares e responsáveis, incluindo registro e acompanhamento das medidas adotadas?",
    importance: "A existência de um fluxo estruturado para comunicação de incidentes contribui para maior transparência, segurança assistencial e fortalecimento da relação de confiança entre a clínica e as famílias. A comunicação adequada de situações imprevistas, bem como das medidas adotadas para manejo e prevenção de recorrências, favorece uma atuação mais ética, organizada e alinhada às boas práticas assistenciais e de gestão de riscos.",
    evidence: [
      "POP (Procedimento Operacional Padrão) sobre gestão e comunicação de incidentes;",
      "Fluxo institucional para notificação e acompanhamento de ocorrências;",
      "Registros de incidentes e das medidas corretivas adotadas;",
      "Registros de comunicação realizada aos familiares e responsáveis;",
      "Atas de reunião relacionadas à análise e discussão de incidentes;",
      "Planos de ação para prevenção de recorrências;",
      "Modelos institucionais de comunicação aos responsáveis;",
      "Registros de treinamentos da equipe sobre gestão de incidentes e segurança assistencial;",
      "Indicadores ou monitoramento interno de eventos e ocorrências assistenciais."
    ]
  },
  {
    title: "11. A clínica disponibiliza acesso à rede Wi-Fi para pacientes e acompanhantes, com informações de acesso visíveis?",
    importance: "A disponibilização de acesso à internet para pacientes e acompanhantes contribui para maior conforto, acessibilidade e experiência durante a permanência na clínica. Além de favorecer a comunicação e o acesso à informação, a oferta de uma conexão estável e de fácil acesso demonstra organização, acolhimento e atenção às necessidades dos beneficiários e familiares no ambiente assistencial.",
    evidence: [
      "Placas, adesivos ou materiais informativos com nome da rede e senha do Wi-Fi;",
      "Sinalização visível na recepção ou áreas de espera;",
      "Demonstração do funcionamento da rede durante a visita técnica;",
      "Fotos da identificação da rede Wi-Fi disponível aos usuários;",
      "Registro institucional da disponibilização do serviço aos pacientes e acompanhantes;",
      "Procedimentos internos relacionados ao acesso e manutenção da rede disponibilizada ao público."
    ]
  },
  {
    title: "12. A clínica possui processo estruturado para cadastro, atualização e monitoramento dos dados dos pacientes na plataforma eletrônica/sistema de informação, incluindo ações de acompanhamento para prevenção de abandono terapêutico?",
    importance: "A manutenção de dados completos e atualizados em plataforma eletrônica é essencial para garantir a continuidade do cuidado, o acompanhamento da evolução terapêutica e a rastreabilidade das informações assistenciais dos beneficiários. Um processo estruturado de cadastro e atualização permite maior segurança na gestão clínica, facilita o monitoramento da adesão ao tratamento e contribui para a identificação precoce de situações de risco para abandono terapêutico.",
    evidence: [
      "Cadastro atualizado dos pacientes na plataforma eletrônica/sistema de informação;",
      "Demonstração de acesso ao sistema contendo informações clínicas e cadastrais dos pacientes;",
      "POP (Procedimento Operacional Padrão) referente ao cadastro, atualização e monitoramento de dados dos pacientes;",
      "Fluxograma institucional descrevendo o processo de inclusão, atualização e acompanhamento dos pacientes na plataforma;",
      "Registros de acompanhamento terapêutico e evolução clínica realizados no sistema;",
      "Evidências de ações realizadas para prevenção de abandono terapêutico;",
      "Relatórios, indicadores ou planilhas de monitoramento de adesão e continuidade do tratamento;",
      "Registros de contato com responsáveis em situações de ausência, baixa adesão ou risco de abandono;",
      "Amostragem de prontuários demonstrando coerência entre os registros clínicos e os dados cadastrados na plataforma;",
      "Evidências de atualização periódica das informações cadastrais e assistenciais dos pacientes;",
      "Protocolos institucionais relacionados ao acompanhamento do desenvolvimento dos beneficiários e gestão da continuidade terapêutica."
    ]
  },
  {
    title: "13. A clínica promove treinamento sistemático aos profissionais para utilização da plataforma eletrônica cedida pela Unimed Natal, garantindo o correto registro, acompanhamento terapêutico e monitoramento do desenvolvimento dos beneficiários?",
    importance: "A capacitação dos profissionais para utilização adequada da plataforma cedida pela Unimed Natal é fundamental para assegurar a padronização dos registros assistenciais, a qualidade das informações inseridas no sistema e a efetividade do acompanhamento terapêutico dos beneficiários neurodivergentes.",
    evidence: [
      "Lista de presença ou registros formais de treinamentos realizados com os profissionais;",
      "Cronograma institucional de capacitações sobre utilização da plataforma;",
      "Certificados ou comprovantes de participação em treinamentos;",
      "Material de apoio utilizado nas capacitações, como apostilas, manuais, apresentações, vídeos ou tutoriais;",
      "POP (Procedimento Operacional Padrão) referente à utilização da plataforma eletrônica;",
      "Registros de treinamentos de integração para novos colaboradores;",
      "Evidências de reciclagens ou treinamentos periódicos sobre atualização do sistema;",
      "Relatórios de acesso, utilização ou conformidade no preenchimento da plataforma;",
      "Registros de orientações fornecidas aos beneficiários e/ou responsáveis quanto ao uso da plataforma, quando aplicável;",
      "Fluxo institucional relacionado ao suporte e acompanhamento da utilização do sistema pelos profissionais."
    ]
  },
  {
    title: "14. Dispõe de Informações Integradas do Paciente/Cliente, Permitindo Acesso ao Histórico dos Atendimentos Realizados pela Equipe Multidisciplinar?",
    importance: "Para clínicas que realizam atendimento a pessoas neurodivergentes, é fundamental contar com informações integradas em um único ambiente, possibilitando que a equipe multidisciplinar tenha acesso ao histórico completo do paciente. Isso inclui avaliações, diagnósticos, planos terapêuticos, registros de atendimentos, evoluções clínicas e demais informações relevantes ao acompanhamento do cuidado.",
    evidence: [
      "Demonstração do sistema de prontuário eletrônico ou físico integrado, evidenciando o acesso compartilhado da equipe multidisciplinar;",
      "Registros de evolução multiprofissional realizados por diferentes especialidades no mesmo prontuário;",
      "Política institucional sobre sigilo, segurança e confidencialidade das informações dos pacientes;",
      "Registros de treinamentos da equipe sobre utilização do prontuário e padronização dos registros assistenciais."
    ]
  },
  {
    title: "15. A clínica conhece, implementa e cumpre as diretrizes da Lei Geral de Proteção de Dados (LGPD), garantindo o sigilo ético, a confidencialidade e a segurança das informações dos pacientes, inclusive em ambiente virtual?",
    importance: "A proteção das informações pessoais e sensíveis dos pacientes é um princípio fundamental da assistência em saúde e uma exigência legal prevista na Lei Geral de Proteção de Dados (LGPD). O cumprimento dessas diretrizes assegura a confidencialidade, integridade e rastreabilidade das informações clínicas, promovendo segurança jurídica, ética e institucional.",
    evidence: [
      "Política de Privacidade e Proteção de Dados institucional alinhada à LGPD;",
      "Termos de consentimento livre e esclarecido assinados pelos responsáveis legais dos pacientes;",
      "POP (Procedimento Operacional Padrão) relacionado ao armazenamento, acesso, compartilhamento, backup e descarte de dados;",
      "Fluxograma institucional sobre tratamento e proteção das informações dos pacientes;",
      "Contratos com fornecedores, terceiros ou sistemas contendo cláusulas de confidencialidade e proteção de dados;",
      "Registros de treinamento e capacitação da equipe sobre LGPD, sigilo ético e segurança da informação;",
      "Controle de acessos aos sistemas eletrônicos e prontuários;",
      "Evidências de utilização de senhas individuais, perfis de acesso e mecanismos de rastreabilidade;",
      "Política de backup e recuperação de dados institucionais;",
      "Registros de incidentes, notificações ou plano de resposta relacionados à segurança da informação;",
      "Evidências de descarte seguro de documentos físicos e digitais contendo dados sensíveis;",
      "Termos de confidencialidade assinados por colaboradores, prestadores e terceiros;",
      "Comprovação de orientação aos profissionais quanto ao uso ético das informações em ambiente virtual."
    ]
  },
  {
    title: "16. A clínica executa e monitora regularmente testes de segurança da informação para identificar vulnerabilidades de acesso aos dados, implementando planos de ação e correções imediatas sempre que detectadas falhas ou riscos de vazamento?",
    importance: "A realização periódica de testes de segurança da informação é essencial para garantir a proteção dos dados sensíveis dos pacientes, assegurando a confidencialidade, integridade e disponibilidade das informações assistenciais. O monitoramento contínuo das vulnerabilidades permite identificar riscos antes que causem impactos à instituição e aos beneficiários.",
    evidence: [
      "Relatórios de testes de segurança da informação, como pentests, varreduras de vulnerabilidade e auditorias de sistemas;",
      "Registros de monitoramento periódico da segurança dos sistemas e bancos de dados;",
      "Planos de ação elaborados para correção de vulnerabilidades identificadas;",
      "Evidências das correções implementadas, contendo prazos, responsáveis e datas de resolução;",
      "Ata de reuniões ou registros institucionais relacionados à análise de riscos e melhorias de segurança;",
      "POP referente à gestão de incidentes e segurança da informação;",
      "Política institucional de segurança da informação e proteção de dados;",
      "Relatórios de atualização de sistemas, antivírus, firewalls e mecanismos de proteção digital;",
      "Evidências de controle de acessos, autenticação e rastreabilidade das informações;",
      "Registros de incidentes de segurança e medidas adotadas para contenção e prevenção de recorrências;",
      "Contratos com empresas terceirizadas de TI com cláusulas de proteção de dados;",
      "Cronograma institucional de avaliações periódicas de segurança da informação;",
      "Registros de treinamento das equipes sobre prevenção de vazamento de dados e boas práticas."
    ]
  },
  {
    title: "17. A clínica estabelece, implementa e mantém plano de contingência para situações de descontinuidade de acesso, perda, violação ou comprometimento de dados e informações, garantindo a continuidade e a segurança dos processos assistenciais e administrativos?",
    importance: "A implementação de um plano de contingência é essencial para garantir a continuidade das atividades da clínica em situações que comprometam a disponibilidade, confidencialidade ou integridade das informações institucionais e assistenciais (falhas sistêmicas, indisponibilidade de servidores, ataques cibernéticos, perda de dados ou danos físicos).",
    evidence: [
      "Plano de Contingência de Dados contendo fluxos e procedimentos para perda, indisponibilidade ou violação de informações;",
      "POP (Procedimento Operacional Padrão) relacionado à contingência, recuperação e continuidade dos sistemas;",
      "Registros de realização periódica de backups dos sistemas e bancos de dados;",
      "Evidências de armazenamento seguro dos backups em ambiente protegido ou nuvem;",
      "Relatórios ou registros de testes de recuperação/restauração de dados realizados periodicamente;",
      "Plano de continuidade operacional em caso de falhas de sistemas;",
      "Definição formal dos responsáveis pela execução e monitoramento do plano de contingência;",
      "Registros de incidentes relacionados à perda de acesso e respectivas ações corretivas;",
      "Cronograma de monitoramento, validação e atualização dos backups;",
      "Registros de treinamento das equipes sobre procedimentos de contingência e recuperação."
    ]
  },
  {
    title: "18. A clínica possui regras e orientações institucionais relacionadas à segurança da informação e ao uso adequado de dados sensíveis?",
    importance: "A adoção de medidas de segurança da informação é fundamental para garantir a confidencialidade, integridade e proteção dos dados dos beneficiários, familiares e profissionais envolvidos na assistência.",
    evidence: [
      "Política de Segurança da Informação institucionalizada;",
      "Termos de confidencialidade e uso de sistemas assinados pelos colaboradores;",
      "POP sobre uso de sistemas, dispositivos e proteção de dados;",
      "Registros de treinamentos realizados com a equipe sobre segurança da informação;",
      "Controle de acesso aos sistemas por login e senha individual;",
      "Regras institucionais sobre uso de e-mail, dispositivos móveis e softwares externos;",
      "Evidências de utilização de antivírus e mecanismos de proteção digital;",
      "Fluxos ou orientações sobre armazenamento, compartilhamento e proteção de dados sensíveis."
    ]
  },
  {
    title: "19. A clínica estabelece mecanismos de segurança e diretrizes institucionais para comunicações virtuais com pacientes, responsáveis, profissionais de saúde, visitantes e acompanhantes, garantindo a confidencialidade e a proteção das informações compartilhadas?",
    importance: "A utilização de ferramentas de comunicação virtual (WhatsApp, e-mail, videochamadas, teleatendimento) tornou-se parte essencial da assistência. No entanto, o uso inadequado pode expor dados sensíveis. A definição de diretrizes claras protege os dados e assegura conformidade ética e legal com a LGPD.",
    evidence: [
      "Política institucional de uso de mídias sociais e comunicação virtual com diretrizes de segurança e confidencialidade;",
      "POP referente à realização de comunicações virtuais, telemonitoramento, teleconsulta ou teleatendimento;",
      "Registros de treinamento da equipe sobre comunicação virtual segura e sigilo profissional;",
      "Termos de consentimento assinados pelos responsáveis para teleatendimento/telemonitoramento;",
      "Normativas internas orientando quais informações podem ser compartilhadas digitalmente;",
      "Evidências de utilização de plataformas seguras e autorizadas para comunicação assistencial;",
      "Controle de acessos e permissões em plataformas de comunicação institucional."
    ]
  },
  {
    title: "20. A clínica monitora e executa manutenções preventivas e corretivas dos sistemas de Tecnologia da Informação, garantindo a segurança, estabilidade e continuidade das operações assistenciais e administrativas?",
    importance: "A manutenção preventiva e corretiva de TI assegura o funcionamento adequado dos equipamentos, sistemas e plataformas, reduzindo riscos de falhas operacionais, perda de dados e interrupções no atendimento aos beneficiários.",
    evidence: [
      "Cronograma institucional de manutenção preventiva de TI;",
      "Registros de manutenção preventiva e corretiva em hardware e software;",
      "Ordens de serviço, relatórios técnicos ou comprovantes de atendimento de TI;",
      "Contratos com empresas especializadas em suporte de TI;",
      "Evidências de atualização periódica de sistemas operacionais, antivírus e firewalls;",
      "POP de manutenção e suporte dos sistemas tecnológicos;",
      "Inventário atualizado de equipamentos e ativos de Tecnologia da Informação;",
      "Registros de testes e validações após intervenções corretivas."
    ]
  },
  {
    title: "21. A clínica realiza o dimensionamento adequado dos recursos humanos, tecnológicos e da infraestrutura física, considerando a demanda assistencial e o nível de complexidade dos serviços prestados?",
    importance: "O dimensionamento adequado dos recursos humanos, tecnológicos e da infraestrutura é essencial para garantir a qualidade, segurança e eficiência da assistência, prevenindo a sobrecarga das equipes e atrasos no atendimento.",
    evidence: [
      "Relatórios de dimensionamento da equipe multiprofissional com base na demanda assistencial;",
      "Dados e indicadores relacionados ao volume de atendimentos realizados;",
      "Escalas de profissionais compatíveis com a quantidade de pacientes atendidos;",
      "Demonstrativo da capacidade instalada da clínica (salas, equipamentos, recursos e capacidade operacional);",
      "Relatórios de análise da demanda e perfil de complexidade dos atendimentos;",
      "Inventário atualizado de equipamentos e recursos tecnológicos disponíveis;",
      "Fluxograma operacional demonstrando organização da assistência;",
      "Registros de reuniões gerenciais voltadas ao planejamento de recursos."
    ]
  },
  {
    title: "22. Estabelece e formaliza a estrutura hierárquica institucional, considerando suas responsabilidades e funções?",
    importance: "A definição de uma estrutura hierárquica bem-organizada é essencial para evidenciar a visão sistêmica e a gestão por processos dentro da organização, com atribuições claras representadas em organograma.",
    evidence: [
      "Organograma do serviço de saúde representando graficamente a estrutura organizacional (áreas administrativas e assistenciais);",
      "Apresentação de Regimento Interno formalizando a estrutura hierárquica e as responsabilidades de cada função."
    ]
  },
  {
    title: "23. Dissemina aos colaboradores e partes interessadas os padrões de conduta e estratégias organizacionais?",
    importance: "Garante o alinhamento ético e estratégico de toda a equipe em torno dos princípios, valores e metas assistenciais da clínica.",
    evidence: [
      "Manual / Regimento / Código de Conduta;",
      "Plano Estratégico com as metas e objetivos do serviço assistencial;",
      "Registros de treinamento e assinatura dos colaboradores no Código de Conduta."
    ]
  },
  {
    title: "24. Executa contrato terapêutico com os pacientes, estabelecendo regras e bases terapêuticas?",
    importance: "É primordial que a clínica apresente, por escrito, seu compromisso com os direitos e deveres dos pacientes em cada etapa do atendimento, desde o primeiro contato até o desfecho do tratamento.",
    evidence: [
      "Contrato terapêutico com direitos e deveres do paciente e etapas do tratamento;",
      "Material informativo (folder ou cartilha sobre direitos e deveres);",
      "Comprovante de ciência com assinatura dos pacientes/responsáveis no contrato."
    ]
  },
  {
    title: "25. Gerencia a estrutura física para promover a segurança do paciente e da equipe de saúde?",
    importance: "A segurança de pacientes e equipes passa pela manutenção da estrutura física (aspectos estruturais, hidráulicos, elétricos, cantos arredondados, protetores de quina e protetores em todas as tomadas).",
    evidence: [
      "Laudo de vistoria do Corpo de Bombeiros atualizado;",
      "Manutenção preventiva e corretiva de equipamentos com registros formais;",
      "Registros fotográficos de cantos arredondados, protetores de tomada e conservação predial."
    ]
  },
  {
    title: "26. A clínica dispõe de condições adequadas de acessibilidade física, comunicacional, sensorial e atitudinal, assegurando o acesso seguro, autônomo, inclusivo e humanizado aos beneficiários, acompanhantes e profissionais?",
    importance: "Garante a acessibilidade plena conforme a Lei Brasileira de Inclusão e NBR 9050, promovendo autonomia, independência e redução de barreiras atitudinais e sensoriais.",
    evidence: [
      "Acesso por rampas, corrimãos, portas adaptadas e banheiros acessíveis;",
      "Sinalização visual e tátil adequada;",
      "Ambientes com redução de barreiras sensoriais (ruídos, iluminação excessiva);",
      "Disponibilidade de recursos de comunicação acessível;",
      "Fluxos prioritários e acolhimento inclusivo;",
      "Capacitação da equipe para atendimento de pessoas com deficiência e neurodivergentes."
    ]
  },
  {
    title: "27. A clínica disponibiliza sala de espera e/ou recepção com assentos para acomodar pacientes e acompanhantes?",
    importance: "Garante conforto, acessibilidade e ambiência apropriada ao público infantil, com mobiliário ergonômico e recursos lúdicos.",
    evidence: [
      "Espaço limpo, organizado e seguro;",
      "Mobiliário apropriado para crianças e assentos confortáveis suficientes;",
      "Disponibilidade de recursos lúdicos e educativos compatíveis com a faixa etária;",
      "Controle de estímulos sensoriais excessivos e iluminação adequada;",
      "Disponibilidade de fraldário e área livre."
    ]
  },
  {
    title: "28. As salas de atendimento possuem isolamento acústico adequado, garantindo privacidade, confidencialidade e manejo sensorial?",
    importance: "Ambiente sereno e livre de distrações, minimizando ruídos externos e internos para otimizar o vínculo e a concentração terapêutica.",
    evidence: [
      "Observação da ausência de ruídos externos e entre salas;",
      "Preservação da privacidade durante os atendimentos;",
      "Condições ambientais adequadas para concentração e setting terapêutico;",
      "Integridade estrutural de portas, divisórias e revestimentos acústicos."
    ]
  },
  {
    title: "29. A clínica apresenta atualização de alvarás, registros e habilitações periodicamente, mantendo os documentos em local visível?",
    importance: "Garante a legalidade sanitária e conformidade jurídica institucional dos serviços prestados.",
    evidence: [
      "Alvará de Funcionamento atualizado e afixado em local visível;",
      "Licença Sanitária municipal/estadual atualizada e visível;",
      "Registros nos conselhos de classe dos profissionais e da clínica;",
      "Cadastro atualizado no CNES com corpo clínico correspondente."
    ]
  },
  {
    title: "30. A clínica dispõe de salas de atendimento individualizadas adequadas para a realização das terapias?",
    importance: "Salas individualizadas contribuem para maior privacidade, redução de estímulos concorrentes e foco nas necessidades singulares do paciente.",
    evidence: [
      "Salas de atendimento individualizadas disponíveis;",
      "Organização física e identificação conforme modalidade assistencial;",
      "Registros fotográficos e distribuição compatível com a demanda assistencial."
    ]
  },
  {
    title: "31. A clínica disponibiliza banheiros adequados para pacientes e profissionais, incluindo fraldário e chuveiro de apoio?",
    importance: "Fundamental para conforto, privacidade, higiene e suporte em situações imprevistas (sujidades, fezes, vômitos em crianças).",
    evidence: [
      "Sanitários limpos e adaptados para PCD e público infantil;",
      "Disponibilidade de fraldário equipado e chuveiro de emergência assistencial;",
      "Dispensadores de sabonete líquido, papel-toalha e barras de apoio."
    ]
  },
  {
    title: "32. A clínica dispõe de mobiliário adequado, proporcional e acessível para o público infantil e pessoas com deficiência (PCDs)?",
    importance: "Mobiliário ergonômico favorece maior autonomia, conforto postural e participação nas atividades assistenciais.",
    evidence: [
      "Mobiliário adaptado e proporcional ao público infantil (mesas e cadeiras de várias alturas);",
      "Espaços adaptados para cadeirantes;",
      "Registros fotográficos da adequação ergonômica."
    ]
  },
  {
    title: "33. A clínica adota medidas de segurança na estrutura física e no mobiliário com o objetivo de prevenir acidentes?",
    importance: "Prevenção de acidentes no ambiente assistencial mediante mobiliário protegido e estruturas seguras.",
    evidence: [
      "Mobiliários com cantos arredondados ou protetores de quina;",
      "Protetores de tomada em todas as salas e corredores;",
      "Proteção em portas, vidros e janelas."
    ]
  },
  {
    title: "34. Dispõe de brinquedos e materiais pedagógicos com selo do INMETRO, mantendo-os em boas condições e em quantidade suficiente?",
    importance: "Garante conformidade com padrões de segurança, evitando peças soltas ou materiais tóxicos que ponham em risco crianças com TEA.",
    evidence: [
      "Brinquedos com selo do INMETRO;",
      "Inventário de brinquedos e estado de conservação;",
      "Rotina documentada de higienização e manutenção periódica dos materiais."
    ]
  },
  {
    title: "35. A instituição possui controle de acesso aos ambientes da clínica?",
    importance: "Previne evasões de crianças, acessos indevidos a áreas restritas e exposição a riscos ambientais.",
    evidence: [
      "Mecanismos de controle na portaria/recepção (crachás, biometria, fechaduras eletrônicas);",
      "POP de controle de entrada, circulação e permanência de pessoas;",
      "Identificação de áreas de acesso restrito."
    ]
  },
  {
    title: "36. A instituição dispõe de ambientes que favoreçam a autorregulação dos pacientes?",
    importance: "Redução de sobrecargas sensoriais, manejo de crises comportamentais e apoio à organização emocional.",
    evidence: [
      "Salas ou cantos de descompressão e autorregulação sensorial;",
      "Recursos de apoio (iluminação adaptada com dimmer, abafadores de ruído, brinquedos sensoriais);",
      "POP de uso do ambiente de autorregulação."
    ]
  },
  {
    title: "37. A clínica possui plano de contingência e gerenciamento contínuo de recursos para atender situações emergenciais?",
    importance: "Assegura a continuidade e a segurança assistencial mesmo diante de eventos inesperados ou picos de demanda.",
    evidence: [
      "Plano de Contingência institucional escrito;",
      "POP com condutas para diferentes emergências;",
      "Registros de monitoramento de recursos e atas de gestão de risco."
    ]
  },
  {
    title: "38. A clínica possui Plano de Abandono/Evacuação definido, divulgado e acessível com orientações sobre emergências?",
    importance: "Resposta rápida, segura e estruturada em situações de incêndio, desastres ou evacuações prediais.",
    evidence: [
      "Plano de Evacuação ou POP de abandono;",
      "Mapas de rotas de fuga afixados e saídas de emergência sinalizadas;",
      "Registros e listas de presença de simulados periódicos realizados com a equipe."
    ]
  },
  {
    title: "39. A instituição estabelece e implementa um programa estruturado de integração aos novos profissionais (Onboarding)?",
    importance: "Padronização das práticas, qualificação do cuidado e alinhamento com a cultura institucional e atendimento a neurodivergentes.",
    evidence: [
      "Programa institucional de onboarding de colaboradores;",
      "POP de integração e capacitação inicial;",
      "Conteúdos programáticos e declarações assinadas de ciência das normas."
    ]
  },
  {
    title: "40. A clínica capacita e apoia a equipe multiprofissional para atuação em primeiros socorros com kits visíveis e acessíveis?",
    importance: "Garante agilidade no atendimento de suporte básico e mitigação de agravos em acidentes imediatos.",
    evidence: [
      "Certificados e registros de treinamentos de primeiros socorros da equipe;",
      "Kits de primeiros socorros completos, sinalizados e em local de fácil acesso;",
      "Checklist periódico de validade e reposição dos materiais dos kits."
    ]
  },
  {
    title: "41. A clínica estabelece, implementa e registra procedimentos de limpeza e desinfecção de superfícies, equipamentos e brinquedos?",
    importance: "Controle de infecções e prevenção de contaminação cruzada em ambientes de multiterapias infantis.",
    evidence: [
      "POP de limpeza e desinfecção de brinquedos e superfícies;",
      "Cronograma institucional e planilhas de registro diário de higienização;",
      "Relação de produtos saneantes regularizados na ANVISA com instruções de uso."
    ]
  },
  {
    title: "42. A clínica assegura que todos os profissionais mantenham registro ativo e regular em seus conselhos de classe?",
    importance: "Conformidade legal, ética e técnica indispensável para a segurança do paciente e validade dos atos em saúde.",
    evidence: [
      "Certidões de regularidade profissional emitidas pelos conselhos (CRM, CRP, CREFITO, CFFa, etc.);",
      "Planilha ou sistema de controle de vencimento e renovação de anuidades;",
      "Comprovação de bloqueio de agenda em caso de pendência documental cadastral."
    ]
  }
];

export const chapters18to22: Chapter[] = [
  {
    id: "chap-18",
    number: 18,
    title: "Sobre o Acolhimento aos Beneficiários no Núcleo de Cuidado Integrado",
    introduction: "A Gestão de Terapias Especiais é composta por uma equipe multidisciplinar de médica pediatra, psicólogo, fonoaudióloga, terapeuta ocupacional e fisioterapeuta, todos capacitados tecnicamente para o atendimento a beneficiários com diagnóstico classificado no CID F84. Essa equipe compõe a Unidade de Cuidado Integrado e é responsável pela condução das avaliações clínicas no setor das terapias especializadas. O fluxo de atendimento é comumente estruturado em três modalidades: novos entrantes, beneficiários recorrentes e reavaliações.\n\nAtualmente o Núcleo de Cuidado Integrado está localizado na Rua Apodi, nº 228, Cidade Alta, Natal/RN, no prédio da Central de Atendimento da Unimed Natal.",
    illustrationType: "reception",
    imageSrc: "/illustrations/cap18.jpg",
    imageCaption: "Acolhimento humanizado da equipe multidisciplinar às famílias no Núcleo de Cuidado Integrado (Rua Apodi, nº 228).",
    subsections: [
      {
        id: "sub-18-1",
        title: "18.1 Fluxo De Atendimento e Modalidades de Acesso",
        content: [
          "O fluxo de atendimento da Unidade de Cuidado Integrado estrutura-se em três modalidades principais:",
          "1. Novos Entrantes: O atendimento ao beneficiário 'novo entrante' inicia-se a partir do primeiro acesso à rede especializada, mediante apresentação de laudo médico.\nEtapas do processo:\n• A equipe administrativa realiza o contato com a família para agendamento da avaliação multidisciplinar;\n• No dia agendado, a criança comparece acompanhada do responsável;\n• Inicialmente, é realizada uma escuta qualificada com os responsáveis, seguida do preenchimento de formulário padronizado para registro do nível de desenvolvimento da criança (baseline para acompanhamento evolutivo);\n• Durante a anamnese conduzida pela médica pediatra, os demais profissionais realizam observação clínica, podendo aplicar testes adaptados de rastreio do desenvolvimento;\n• Ao final, a equipe multidisciplinar, em conjunto com a médica, fornece orientações aos responsáveis quanto ao quadro e às necessidades terapêuticas.",
          "2. Beneficiários Recorrentes: Refere-se aos beneficiários já inseridos na rede, que retornam para acompanhamento, geralmente após atualização de laudo médico.\nEtapas do processo:\n• O agendamento é realizado pela equipe administrativa, seguindo o mesmo fluxo dos novos entrantes;\n• Caso o beneficiário ainda não tenha passado por avaliação com a equipe multidisciplinar, o processo segue integralmente o fluxo de novos entrantes;\n• Quando já avaliado previamente, o foco do atendimento é o acompanhamento da evolução clínica.",
          "3. Reavaliações: As reavaliações têm como objetivo acompanhar a evolução do beneficiário durante seu percurso terapêutico.\nEtapas do processo:\n• Realiza-se a comparação entre os dados registrados na avaliação inicial e o quadro clínico atual;\n• São analisados também os relatórios dos profissionais assistentes, garantindo uma visão ampliada do desenvolvimento do paciente;\n• A equipe pode aplicar novamente testes adaptados de rastreio e realiza observação clínica, identificando ganhos, estagnações ou novas demandas;\n• Ao final, é realizado feedback estruturado à família, com orientações atualizadas.",
          "Em todos os fluxos (novos entrantes, recorrentes e reavaliações), o processo é finalizado com a definição e autorização das terapias necessárias na rede credenciada ou serviços próprios. Esse processo garante a continuidade do cuidado e o acesso do beneficiário às intervenções adequadas, conforme sua necessidade clínica."
        ]
      }
    ]
  },
  {
    id: "chap-19",
    number: 19,
    title: "Sobre a Avaliação Inicial das Requisições – Auditoria Prévia",
    introduction: "A auditoria prévia avalia a pertinência da solicitação com base em critérios técnicos, assistenciais, regulatórios e contratuais, garantindo a rápida liberação dos tratamentos autorizados.",
    illustrationType: "prior-auth",
    imageSrc: "/illustrations/cap19.jpg",
    imageCaption: "Jornada do cliente: solicitação digital e auditoria médica prévia integrada.",
    subsections: [
      {
        id: "sub-19-1",
        title: "19.1 Jornada do Cliente e Solicitação de Autorizações",
        content: [
          "• Autorização: Após a solicitação médica, o beneficiário Unimed Natal pode solicitar a autorização através do aplicativo Unimed Natal Cliente, site Unimed Natal e com os prestadores credenciados. Além disso, caso necessário, nosso time estará disponível para auxiliar no atendimento presencial.",
          "• Documentos necessários: Em toda solicitação, é necessário anexar o laudo médico, contendo, de forma legível, as seguintes informações:\n  - Nome do beneficiário;\n  - Nome do(s) procedimento(s)/ terapia(s) solicitado(s);\n  - Diagnóstico (CID ou DSM V);\n  - Carimbo e assinatura do médico solicitante.",
          "• Acompanhamento: Para visualizar o andamento da autorização, o beneficiário pode acompanhar em tempo real pelo aplicativo Unimed Natal Cliente ou site da Unimed Natal.",
          "• Utilizadores Recorrentes: O pedido poderá ser direcionado pela própria clínica que o acompanha, gerando mais praticidade às famílias e ao beneficiário.",
          "• Novos Utilizadores: Para novos utilizadores de terapias especiais, realizamos inicialmente o Acolhimento da família e beneficiário.",
          "• Rede de Atendimento: Após a autorização ser concedida, o beneficiário pode buscar nossa rede de atendimento, de acordo com a sua região."
        ]
      }
    ]
  },
  {
    id: "chap-20",
    number: 20,
    title: "Sobre a Biometria Facial",
    introduction: "A biometria facial constitui uma das formas mais modernas e seguras de autenticação atualmente utilizadas no Brasil, contribuindo para o fortalecimento da segurança assistencial, da rastreabilidade dos atendimentos e da confiabilidade dos serviços prestados. Com o objetivo de ampliar a transparência, o controle e a segurança nos atendimentos, a Unimed Natal implantou, desde dezembro de 2023, a tecnologia de reconhecimento facial para validação da identidade de beneficiários e profissionais durante a execução dos serviços assistenciais.\n\nA funcionalidade está disponível por meio dos aplicativos Unimed Natal – Cliente e Unimed Natal – Prestador, permitindo maior rastreabilidade dos atendimentos realizados em consultas, terapias, exames e demais procedimentos. O sistema conta com reconhecimento facial, registro de Check-in e Check-out, e geolocalização vinculada ao local de atendimento.",
    illustrationType: "biometrics",
    imageSrc: "/illustrations/cap20.jpg",
    imageCaption: "Reconhecimento facial seguro e protocolo inclusivo de biometria especial (Lei nº 12.691/2026).",
    subsections: [
      {
        id: "sub-20-0",
        title: "Lei Estadual nº 12.691/2026 e Protocolo de Biometria Especial",
        content: [
          "Em conformidade com a Lei Estadual do Rio Grande do Norte nº 12.691/2026, a operadora reconhece e respeita o direito das pessoas com deficiência, Transtorno do Espectro Autista (TEA), Síndrome de Down ou outras condições neurodivergentes que apresentem hipersensibilidade sensorial ou desconforto relacionado ao uso da biometria facial. Nesses casos, quando houver manifestação do beneficiário ou de seu responsável legal, poderão ser disponibilizados meios alternativos de identificação e validação assistencial, sem prejuízo ao acesso aos serviços autorizados.",
          "Pensando em oferecer uma experiência mais acessível, acolhedora e adequada às necessidades de seus beneficiários, foi desenvolvida a Biometria Especial, funcionalidade criada para tornar o processo de identificação mais simples, confortável e humanizado."
        ]
      },
      {
        id: "sub-20-1",
        title: "20.1 Como Funciona o Processo da Biometria",
        content: [
          "1. Quando o beneficiário chega à clínica com a requisição autorizada, a execução é realizada junto à equipe de atendimento. A guia fica disponível no aplicativo do prestador para os profissionais da clínica.",
          "2. No início do atendimento, o profissional acessa a guia pelo app e realiza o check-in com validação facial do beneficiário e do terapeuta executante.",
          "3. Ao término do atendimento, o profissional clica em 'Finalizar Sessão', realizando nova validação biométrica (check-out).",
          "4. Em casos de inconsistência que impeçam a conclusão do check-out, o profissional poderá registrar até 10 justificativas por mês (contabilizadas mensalmente, com reinício automático no primeiro dia de cada mês)."
        ]
      },
      {
        id: "sub-20-2",
        title: "20.2 e 20.3 Objetivos e Orientações Importantes",
        content: [
          "• Objetivos da biometria: Confirmar a identidade de beneficiário e profissional; assegurar que os atendimentos sejam executados por profissionais habilitados e credenciados; registrar horários reais de início e término; reduzir fraudes e oferecer transparência.",
          "• Orientações importantes: Profissionais e beneficiários devem manter fotos atualizadas nos apps Unimed Natal – Prestador e Unimed Natal – Cliente. Para atendimentos domiciliares, confirmar previamente a geolocalização do endereço.",
          "• Regra de Glosa CM100: A validação biométrica deverá ser realizada obrigatoriamente no início e no final de cada atendimento. Atendimentos realizados sem validação biométrica poderão sofrer glosa automática (CM100)."
        ]
      },
      {
        id: "sub-20-4",
        title: "20.4 Como o Aplicativo Funciona (Passo a Passo)",
        content: [
          "• Execução da requisição: Feita pela atendente na chegada do beneficiário com a requisição autorizada.",
          "• Disponibilidade no app: A guia fica disponível no aplicativo do prestador para os profissionais vinculados.",
          "• Check-in do serviço: O profissional localiza a guia e realiza o check-in de serviço com a facial dele e do assistido.",
          "• Validação de biometria: O processo avança após a validação bem-sucedida de ambas as biometrias.",
          "• Início da sessão: O atendimento é iniciado.",
          "• Finalização da sessão: Ao término, o terapeuta clica em 'Finalizar Sessão' e realiza as validações biométricas de check-out, havendo opção de justificativa quando necessário (até 10 por mês)."
        ]
      },
      {
        id: "sub-20-5",
        title: "20.5 Funcionalidades: Check-Out Emergencial (v1.9.0)",
        content: [
          "O Check-Out Emergencial otimiza o encerramento de sessões quando o profissional não conseguiu realizar o check-out da guia anterior (por esquecimento, saídas imprevistas ou encerramentos antecipados).",
          "O sistema identifica a sessão em aberto e exibe a mensagem: 'Você tem sessão em andamento. Deseja finalizar com glosa e iniciar uma nova sessão?'",
          "Ao clicar em 'Sim', o sistema encerra a sessão anterior como 'check-in com glosa' e permite o início imediato do próximo atendimento. A glosa somente se efetiva após a conclusão real do check-in da nova sessão."
        ]
      },
      {
        id: "sub-20-6",
        title: "20.6 Orientações em Caso de Instabilidade do Sistema",
        content: [
          "Em casos de instabilidade, os atendimentos NÃO DEVERÃO SER INTERROMPIDOS OU SUSPENSOS, ocorrendo normalmente com registro nas folhas de frequência e evoluções clínicas.",
          "• Erro da operadora: Comunicação oficial e envio de XML sem a glosa CM100.",
          "• Erro da clínica (queda de internet/energia): XML enviado com glosa CM100, devendo a clínica apresentar recurso de glosa com documentos comprobatórios (declaração da operadora de internet ou comprovante da COSERN).",
          "• Relatório de guias não apresentadas: As clínicas devem consultar previamente esse relatório no Portal do Prestador para evitar cobranças em duplicidade."
        ]
      },
      {
        id: "sub-20-7",
        title: "20.7 Perguntas e Respostas Frequentes (FAQ)",
        content: [
          "1. Qual a real necessidade de biometria facial em crianças com necessidades específicas? Aprimora a transparência, segurança, acompanhamento dos profissionais executantes e conformidade assistencial.",
          "2. Caso um pai não queira dar o consentimento para a biometria, a criança pode continuar a terapia? Há previsão contratual para o uso desse mecanismo de regulação, que garante agilidade e segurança.",
          "3. Haverá compartilhamento desses dados e como serão tratados? O tratamento segue rigorosamente a LGPD, com dados e fotos criptografados, finalidade exclusiva de autenticação e alto nível de compliance."
        ]
      }
    ]
  },
  {
    id: "chap-21",
    number: 21,
    title: "Matriz de Riscos e Planos de Contingência para Prestadores",
    introduction: "Para salvaguardar a continuidade assistencial do beneficiário neurodivergente e blindar a operação contra quebras de fluxo, os prestadores credenciados e não credenciados devem implantar uma Matriz de Gestão de Riscos Operacionais. A ocorrência de eventos imprevistos não exime a clínica do cumprimento das diretrizes técnicas deste manual.",
    illustrationType: "risk",
    imageSrc: "/illustrations/cap21.jpg",
    imageCaption: "Matriz de riscos operacionais e estratégias de contingência clínica.",
    subsections: [
      {
        id: "sub-21-1",
        title: "21.1 Matriz de Gestão de Riscos Operacionais",
        content: [
          "A tabela a seguir consolida os riscos operacionais identificados, seus impactos assistenciais e as estratégias obrigatórias de mitigação exigidas pela Unimed Natal:"
        ]
      }
    ]
  },
  {
    id: "chap-22",
    number: 22,
    title: "Requisitos Avaliados na Visita de Qualificação do Prestador",
    introduction: "Este capítulo aborda as diretrizes relacionadas à organização documental, padronização de processos e formalização das rotinas assistenciais, conforme previsto na Resolução da Diretoria Colegiada (RDC) nº 63, de 25 de novembro de 2011, da ANVISA, que dispõe sobre os requisitos de boas práticas para funcionamento dos serviços de saúde.\n\nConforme estabelecido no Artigo 51 da RDC nº 63/2011, os serviços de saúde devem manter normas, procedimentos e rotinas técnicas escritas, atualizadas e acessíveis às equipes envolvidas nos processos assistenciais. Nesse contexto, a Unimed Natal contará com uma equipe técnica responsável pelo acompanhamento e monitoramento dos prestadores de serviços, com o objetivo de avaliar a conformidade dos processos institucionais, assistenciais e documentais em relação às diretrizes regulatórias vigentes.\n\nA seguir, são apresentados os 42 requisitos detalhados que serão avaliados na visita de qualificação do prestador, acompanhados de sua importância técnica e exemplos de evidências exigidas.",
    illustrationType: "checklist",
    imageSrc: "/illustrations/cap22.jpg",
    imageCaption: "Vistoria presencial de qualificação: checklist de conformidade sanitária e boas práticas ANVISA (RDC nº 63/2011).",
    subsections: [
      {
        id: "sub-22-1",
        title: "22.1 Relação Completa dos Requisitos Avaliados na Visita Técnica",
        content: [
          "Os requisitos a seguir constituem a base norteadora para a avaliação da qualidade da rede prestadora pela Unimed Natal, devendo as clínicas compreenderem as oportunidades de melhoria contínua a serem instituídas.",
          "É importante ressaltar que, além dos pontos abordados nos tópicos deste capítulo, as orientações, normas técnicas e procedimentos administrativos descritos neste Manual também poderão ser objeto de avaliação técnica de qualificação do prestador.",
          "Dessa forma, todo o conteúdo apresentado neste Manual deve ser lido, compreendido e observado pelos prestadores, servindo como referência para a correta execução das atividades e para o cumprimento dos requisitos estabelecidos pela instituição."
        ]
      }
    ]
  }
];
