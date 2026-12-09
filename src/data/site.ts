import type {
  AboutHighlight,
  Certification,
  Education,
  Experience,
  Project,
  SectionMeta,
  SkillGroup,
} from './types';

export type Segment = { text: string; tone?: 'cyan' | 'red' | 'blue' };
export type TerminalCommand = { cmd: string; output: Segment[][] };

export const nav: { id: string; label: string }[] = [
  { id: 'hero', label: 'Apresentação' },
  { id: 'sobre', label: 'Trajetória' },
  { id: 'formacao', label: 'Formação' },
  { id: 'competencias', label: 'Competências' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'certificacoes', label: 'Certificações' },
  { id: 'contato', label: 'Contato' },
];

export const sections: Record<string, SectionMeta> = {
  sobre: {
    id: 'sobre',
    navLabel: 'Trajetória',
    eyebrow: 'Apresentação',
    title: 'Trajetória orientada à inovação',
    description:
      'A integração entre conhecimento prático de infraestrutura e o estado da arte em inteligência artificial.',
  },
  formacao: {
    id: 'formacao',
    navLabel: 'Formação',
    eyebrow: 'Formação Institucional',
    title: 'Formação Acadêmica & Técnica',
    description:
      'Instituições públicas federais de excelência que fundamentam meus princípios técnicos e científicos.',
  },
  competencias: {
    id: 'competencias',
    navLabel: 'Competências',
    eyebrow: 'Stack de Conhecimento',
    title: 'Competências Técnicas',
    description:
      'Tecnologias, ferramentas e disciplinas dominadas através de estudos aprofundados e projetos práticos.',
  },
  experiencia: {
    id: 'experiencia',
    navLabel: 'Experiência',
    eyebrow: 'Evolução • Linha do Tempo',
    title: 'Experiência Profissional & Prática',
    description:
      'Acompanhe a cronologia das etapas de desenvolvimento técnico e acadêmico comprovados.',
  },
  projetos: {
    id: 'projetos',
    navLabel: 'Projetos',
    eyebrow: 'Portfólio Aplicado',
    title: 'Projetos & Soluções',
    description:
      'Aplicações práticas de Inteligência Artificial, automação e infraestrutura de sistemas.',
  },
  certificacoes: {
    id: 'certificacoes',
    navLabel: 'Certificações',
    eyebrow: 'Capacitação Contínua',
    title: 'Certificações & Cursos',
    description:
      'Aprimoramento contínuo em inteligência artificial, redes, sistemas e engenharia de software.',
  },
  contato: {
    id: 'contato',
    navLabel: 'Contato',
    eyebrow: 'Contato',
    title: 'Contato & Oportunidades',
    description:
      'Aberto para oportunidades profissionais, projetos em tecnologia, estágios e networking.',
  },
};

export const hero = {
  badges: ['Inteligência Artificial & Computação', 'UFDPar • IFMA'],
  category: 'Desenvolvedor IA & Sistemas',
  nameLine1: 'Carlos Henrique',
  nameLine2: 'Aguiar Caldas',
  headline:
    '"Construindo soluções, explorando possibilidades e transformando tecnologia em inovação."',
  summary: [
    { text: 'Bacharelado em Inteligência Artificial pela ' },
    { text: 'UFDPar', strong: true },
    { text: ' e Técnico em Informática pelo ' },
    { text: 'IFMA', strong: true },
    {
      text: '. Atuação com foco em Machine Learning, automação inteligente, fine-tuning de modelos e engenharia de sistemas com infraestrutura Linux e servidores de alta performance.',
    },
  ] as { text: string; strong?: boolean }[],
  cta: { primary: 'Conheça minha trajetória', secondary: 'Entre em contato' },
  socialsLabel: 'Conexões profissionais:',
  terminal: {
    title: 'caldas@neural-core: ~',
    status: 'SYS.READY',
    commands: [
      {
        cmd: 'whoami',
        output: [
          [
            { text: 'Carlos Henrique Aguiar Caldas ' },
            { text: '[AI Researcher & Developer]', tone: 'cyan' },
          ],
        ],
      },
      {
        cmd: 'cat /etc/formation.profile',
        output: [
          [{ text: '• B.S. in Artificial Intelligence (UFDPar)' }],
          [{ text: '• Tech Degree in Informatics (IFMA)' }],
        ],
      },
      {
        cmd: 'ai-agent --status --evaluate',
        output: [
          [
            { text: '• Core Stack: ' },
            { text: 'Python, Java, JS, Shell', tone: 'cyan' },
          ],
          [
            { text: '• Systems: ' },
            { text: 'Linux Arch/Ubuntu, Networks, Servers', tone: 'red' },
          ],
          [
            { text: '• Deep Tech: ' },
            { text: 'ML, Fine-tuning, Smart Chatbots', tone: 'blue' },
          ],
        ],
      },
    ] satisfies TerminalCommand[],
    training: 'Loss: 0.0142 | Epoch: 50/50 [Completed]',
    statusBoxes: [
      { label: 'Modo Operacional', value: 'Ativo & Aberto' },
      { label: 'Ambiente Primário', value: 'Linux / AI Labs' },
    ],
  },
};

export const about = {
  body: [
    [
      { text: 'Minha paixão pela tecnologia começou com uma base rigorosa no ' },
      { text: 'Instituto Federal do Maranhão (IFMA)', strong: true },
      { text: ', onde me formei como ' },
      { text: 'Técnico em Informática', strong: true },
      {
        text: '. Durante esse período, desenvolvi um entendimento aprofundado sobre o funcionamento essencial dos computadores: redes, arquitetura, automação com Shell Script e a confiabilidade de ambientes ',
      },
      { text: 'Linux e administração de servidores', strong: true },
      { text: '.' },
    ],
    [
      {
        text: 'Essa sólida compreensão da base computacional me impulsionou naturalmente a dar o próximo passo: ingressar no ',
      },
      { text: 'Bacharelado em Inteligência Artificial', strong: true },
      { text: ' pela ' },
      { text: 'Universidade Federal do Delta do Parnaíba (UFDPar)', strong: true },
      { text: '.' },
    ],
    [
      {
        text: 'Hoje, meu foco profissional une esses dois pilares: a precisão e robustez da engenharia de sistemas com a capacidade transformadora da ',
      },
      {
        text: 'Inteligência Artificial, Machine Learning, desenvolvimento de chatbots inteligentes e fine-tuning de modelos',
        strong: true,
      },
      { text: '.' },
    ],
  ] as { text: string; strong?: boolean }[][],
  highlights: [
    {
      title: 'Visão de Engenharia de Sistemas',
      description:
        'Capacidade de atuar desde o nível de sistema e automação até arquiteturas neurais avançadas.',
    },
    {
      title: 'Aprendizado Contínuo em IA',
      description:
        'Pesquisa constante em novos modelos, automações de fluxos e técnicas de otimização de IA.',
    },
  ] satisfies AboutHighlight[],
  quote:
    '"A tecnologia atinge seu valor máximo quando conecta uma base estrutural sólida à inteligência capaz de resolver problemas reais."',
  pillars: [
    {
      title: 'Fundação Técnica Robusta de Sistemas',
      description:
        'Experiência prática com Linux, Shell Script, redes e gestão de servidores adquirida desde o IFMA.',
    },
    {
      title: 'Vanguarda em Inteligência Artificial',
      description:
        'Modelagem matemática, algoritmos de Machine Learning, pipelines de dados e LLMs pela UFDPar.',
    },
    {
      title: 'Automação e Criação de Soluções',
      description:
        'Desenvolvimento de agentes conversacionais, automação de processos e integração de APIs modernas.',
    },
  ] satisfies AboutHighlight[],
};

export const education: Education[] = [
  {
    status: 'Graduação • Em Andamento',
    degree: 'Bacharelado em Inteligência Artificial',
    org: 'Universidade Federal do Delta do Parnaíba (UFDPar)',
    description:
      'Formação de nível superior com ênfase teórica e aplicada em Inteligência Artificial, aprendizado de máquina supervisionado e não supervisionado, redes neurais profundas, processamento de linguagem natural, visão computacional e otimização matemática de algoritmos.',
    tags: [
      'Inteligência Artificial',
      'Machine Learning',
      'Python & Algoritmos',
      'Deep Learning',
      'Modelagem Matemática',
    ],
  },
  {
    status: 'Formação Técnica Concluída',
    degree: 'Técnico em Informática',
    org: 'Instituto Federal do Maranhão (IFMA)',
    description:
      'Formação técnica consolidada em lógica de programação, arquitetura e manutenção de computadores, infraestrutura e protocolos de redes de dados, sistemas operacionais (com ênfase em distribuições Linux), Shell Script e administração de servidores.',
    tags: [
      'Linux & Shell Script',
      'Redes de Computadores',
      'Administração de Servidores',
      'Lógica de Programação',
      'Hardware & Sistemas',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens de Programação',
    items: [
      {
        name: 'Python',
        description:
          'Linguagem principal para IA, Machine Learning, automação de dados e pipelines.',
      },
      {
        name: 'Java',
        description:
          'Programação orientada a objetos robusta, estruturas de dados e lógica empresarial.',
      },
      {
        name: 'JavaScript',
        description:
          'Aplicações dinâmicas, interatividade assíncrona, integração de APIs e web.',
      },
      {
        name: 'Shell Script / Bash',
        description:
          'Automação de rotinas operacionais, administração e manipulação de fluxos no terminal.',
      },
    ],
  },
  {
    title: 'Inteligência Artificial & Machine Learning',
    items: [
      {
        name: 'Machine Learning',
        description:
          'Treinamento, validação e aplicação de modelos preditivos e algoritmos estatísticos.',
      },
      {
        name: 'Desenvolvimento de Chatbots',
        description:
          'Criação de assistentes inteligentes, processamento de linguagem e fluxos conversacionais.',
      },
      {
        name: 'Fine-Tuning de Modelos',
        description:
          'Ajuste fino de pesos em LLMs e modelos para tarefas específicas com alta assertividade.',
      },
      {
        name: 'Automação com IA',
        description:
          'Orquestração de pipelines e extração inteligente de dados com modelos generativos.',
      },
    ],
  },
  {
    title: 'Infraestrutura & Sistemas Operacionais',
    items: [
      {
        name: 'Linux OS',
        description:
          'Domínio avançado de linha de comando, gerenciamento de pacotes, permissões e serviços.',
      },
      {
        name: 'Redes de Computadores',
        description:
          'Configuração de protocolos (TCP/IP, DNS, DHCP, SSH), roteamento e topologias seguras.',
      },
      {
        name: 'Administração de Servidores',
        description:
          'Implantação, manutenção de servidores, monitoramento e configuração de serviços.',
      },
      {
        name: 'Segurança & Virtualização',
        description:
          'Boas práticas em firewalls, chaves SSH, isolamento de processos e virtualização.',
      },
    ],
  },
];

export const experience: Experience[] = [
  {
    role: 'Graduando • Pesquisa e Desenvolvimento em IA',
    period: 'UFDPar • Período Atual',
    company: 'Universidade Federal do Delta do Parnaíba',
    description:
      'Dedicação integral ao aprofundamento das teorias e práticas da Inteligência Artificial moderna, participando ativamente de projetos e estudos nas áreas de processamento de linguagem natural e aprendizado supervisionado.',
    bullets: [
      'Implementação e teste de algoritmos preditivos e redes neurais em Python.',
      'Estudos e desenvolvimento de pipelines de fine-tuning para assistentes inteligentes.',
      'Análise estatística e manipulação de conjuntos de dados para treinamento de modelos.',
    ],
    tags: ['Python', 'Machine Learning', 'Chatbots', 'Fine-Tuning'],
  },
  {
    role: 'Técnico em Informática • Prática em Sistemas e Redes',
    period: 'IFMA • Concluído',
    company: 'Instituto Federal do Maranhão',
    description:
      'Atuação em laboratórios de informática, redes de dados e rotinas de manutenção e administração de sistemas operacionais.',
    bullets: [
      'Configuração e administração de estações de trabalho e servidores com sistema operacional Linux.',
      'Elaboração de scripts em Shell/Bash para automação de tarefas e rotinas repetitivas de administração.',
      'Estruturação e cabeamento de redes locais, configuração de roteadores, switches e serviços de rede.',
    ],
    tags: ['Linux', 'Shell Script', 'Redes', 'Servidores'],
  },
  {
    role: 'Oportunidades • Estágio, Emprego & Projetos',
    period: 'Disponível',
    company: 'Aberto para Conexões e Contratação',
    description:
      'Buscando aplicar e expandir meus conhecimentos em Inteligência Artificial, desenvolvimento de software, automação inteligente e infraestrutura em empresas inovadoras e equipes multidisciplinares.',
    bullets: [],
    tags: ['Estágio em IA', 'Desenvolvimento de Software', 'Automação & Dados'],
  },
];

export const projects: Project[] = [
  {
    id: 'chatbot-finetuning',
    title: 'Sistema de Chatbot Inteligente & Fine-Tuning',
    description:
      'Estruturação de assistente conversacional inteligente com modelo ajustado (fine-tuning) para atendimento e processamento de linguagem natural focado em respostas contextualizadas e de alta precisão.',
    category: 'ai',
    tag: 'IA • NLP',
    techs: ['Python', 'NLP', 'Fine-Tuning', 'Chatbots'],
    link: 'https://github.com/chenriqueagc-cyber',
    org: 'UFDPar AI Lab',
  },
  {
    id: 'automacao-servidores',
    title: 'Automação de Servidores & Shell Scripting',
    description:
      'Suite de scripts desenvolvidos para automação de rotinas em ambientes Linux, incluindo gerenciamento de backups, monitoramento de saúde de servidores, diagnóstico de redes e provisionamento ágil.',
    category: 'infra',
    tag: 'Linux • Automação',
    techs: ['Linux', 'Shell Script', 'Bash', 'Redes'],
    link: 'https://github.com/chenriqueagc-cyber',
    org: 'IFMA Lab',
  },
  {
    id: 'pipeline-ml',
    title: 'Pipeline de Treinamento e Avaliação de Modelos',
    description:
      'Fluxo completo de pré-processamento de dados brutos, engenharia de características (feature engineering) e comparação empírica de algoritmos de aprendizado de máquina para tarefas de classificação e regressão.',
    category: 'ai',
    tag: 'Machine Learning',
    techs: ['Python', 'Machine Learning', 'Data Science', 'Jupyter'],
    link: 'https://github.com/chenriqueagc-cyber',
    org: 'UFDPar',
  },
  {
    id: 'aplicacoes-integradas',
    title: 'Aplicações Integradas & Consumo de Serviços',
    description:
      'Construção de aplicações com persistência de dados, consumo de endpoints RESTful e interfaces responsivas integrando rotinas de backend com automações inteligentes.',
    category: 'dev',
    tag: 'Java • JS • APIs',
    techs: ['Java', 'JavaScript', 'REST APIs', 'Git'],
    link: 'https://github.com/chenriqueagc-cyber',
    org: 'Full-Stack',
  },
];

export const certifications: Certification[] = [
  {
    status: 'Concluído',
    title: 'Fundamentos e Algoritmos de Machine Learning',
    issuer: 'UFDPar • Formação Acadêmica',
    description:
      'Carga horária e prática em algoritmos de aprendizado supervisionado, árvores de decisão, regressões, máquinas de vetores de suporte (SVM) e métricas de desempenho.',
    tags: ['Machine Learning', 'Python'],
  },
  {
    status: 'Concluído',
    title: 'Administração de Redes & Sistemas Linux',
    issuer: 'IFMA • Instituto Federal',
    description:
      'Capacitação com foco em arquitetura TCP/IP, cabeamento estruturado, servidores de arquivos, firewall e rotinas automatizadas com Bash e Shell Script.',
    tags: ['Linux', 'Redes'],
  },
  {
    status: 'Qualificação Técnica',
    title: 'Desenvolvimento e Automação de Chatbots com IA',
    issuer: 'Projetos & Estudos Aplicados',
    description:
      'Criação de agentes virtuais baseados em linguagem natural, integração de modelos generativos, fine-tuning e fluxos de automação interativa.',
    tags: ['Chatbots', 'Fine-Tuning'],
  },
];

export const contact = {
  heading: 'Vamos construir algo inovador juntos?',
  description:
    'Se você busca um profissional com determinação, mentalidade orientada a dados e uma base sólida que une infraestrutura a inteligência artificial, estou à disposição para novos desafios.',
  primary: {
    label: 'LinkedIn Profissional',
    value: 'carlos-henrique-aguiar-caldas',
    href: 'https://br.linkedin.com/in/carlos-henrique-aguiar-caldas-782b23254',
  },
  secondary: {
    label: 'Repositórios de Código',
    value: 'GitHub / Repositórios',
    href: 'https://github.com/chenriqueagc-cyber',
  },
  location: {
    label: 'Localização & Disponibilidade',
    value: 'Parnaíba (PI) / Maranhão • Remoto e Presencial',
  },
};

export const footer = {
  name: 'Carlos Henrique Aguiar Caldas',
  degree: 'Bacharelado em Inteligência Artificial (UFDPar) • Técnico em Informática (IFMA)',
  copyright: '© 2026 Carlos Henrique Aguiar Caldas. Todos os direitos reservados.',
  credit: 'Desenvolvido com foco em alta performance, acessibilidade e inovação.',
};

export const socials = {
  linkedin: 'https://br.linkedin.com/in/carlos-henrique-aguiar-caldas-782b23254',
  github: 'https://github.com/chenriqueagc-cyber',
};
