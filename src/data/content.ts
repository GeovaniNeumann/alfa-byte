import {
  Headset,
  Laptop,
  Network,
  CodeXml,
  MonitorSmartphone,
  ShieldCheck,
  Zap,
  MapPin,
  Lock,
  Handshake,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  items: string[]
  long: string
  includes: string[]
  audience: string
}

export const services: Service[] = [
  {
    id: 'suporte-tecnico',
    icon: Headset,
    title: 'Suporte técnico e Help Desk',
    description:
      'Atendimento remoto e presencial para sua equipe não parar. Resolvemos chamados com agilidade e registramos tudo.',
    items: ['Suporte remoto e presencial', 'Contratos mensais', 'Atendimento a usuários'],
    long: 'Sua equipe abre um chamado e a gente resolve: à distância sempre que possível e presencialmente quando precisa. O objetivo é reduzir paradas e tirar as dúvidas do dia a dia sem burocracia.',
    includes: [
      'Atendimento remoto aos usuários',
      'Visitas presenciais quando necessário',
      'Contratos mensais ou chamados avulsos',
      'Instalação de programas e configuração de e-mail',
      'Orientação para a equipe',
      'Registro e acompanhamento dos chamados',
    ],
    audience: 'Empresas sem equipe de TI própria, ou que querem apoio para a que já têm.',
  },
  {
    id: 'manutencao-de-computadores',
    icon: Laptop,
    title: 'Manutenção de computadores',
    description:
      'Manutenção preventiva e corretiva de computadores, notebooks e impressoras para evitar falhas e prolongar a vida útil.',
    items: ['Formatação e otimização', 'Troca e upgrade de peças', 'Limpeza preventiva'],
    long: 'Cuidamos dos equipamentos da sua empresa antes e depois de o problema aparecer. A manutenção preventiva evita paradas, e a corretiva devolve a máquina funcionando o mais rápido possível.',
    includes: [
      'Formatação e instalação de sistema',
      'Limpeza interna e troca de pasta térmica',
      'Troca e upgrade de memória, SSD e outras peças',
      'Remoção de vírus e correção de lentidão',
      'Configuração de impressoras e periféricos',
      'Recuperação de dados, quando possível',
    ],
    audience: 'Escritórios, lojas e clínicas com vários computadores e impressoras.',
  },
  {
    id: 'redes-e-infraestrutura',
    icon: Network,
    title: 'Redes e infraestrutura',
    description:
      'Projeto, instalação e organização de redes cabeadas e Wi-Fi, servidores e equipamentos para uma operação estável.',
    items: ['Cabeamento estruturado', 'Wi-Fi corporativo', 'Servidores e firewall'],
    long: 'Uma rede bem montada é a base de tudo: internet estável, Wi-Fi que alcança todos os ambientes e arquivos acessíveis para quem precisa. Projetamos, instalamos e organizamos a estrutura da sua empresa.',
    includes: [
      'Cabeamento estruturado',
      'Wi-Fi corporativo com cobertura adequada',
      'Configuração de roteadores, switches e firewall',
      'Servidores de arquivos',
      'Organização de rack e patch panel',
      'Acesso remoto seguro (VPN)',
    ],
    audience: 'Empresas que estão se instalando, mudando de endereço ou sofrendo com internet instável.',
  },
  {
    id: 'desenvolvimento-de-sistemas',
    icon: CodeXml,
    title: 'Desenvolvimento de sistemas',
    description:
      'Sistemas sob medida que automatizam processos e se adaptam à rotina do seu negócio, e não o contrário.',
    items: ['Sistemas web sob medida', 'Integrações e APIs', 'Automação de processos'],
    long: 'Quando as planilhas e os sistemas prontos já não atendem, desenvolvemos uma solução do jeito da sua operação. Você acompanha a entrega em etapas e valida cada uma antes de seguir.',
    includes: [
      'Levantamento e desenho da solução',
      'Sistemas web sob medida',
      'Integração com outros sistemas e APIs',
      'Automação de planilhas e rotinas manuais',
      'Painéis e relatórios',
      'Manutenção e evolução após a entrega',
    ],
    audience: 'Negócios que repetem tarefas manuais ou precisam organizar processos e informações.',
  },
  {
    id: 'criacao-de-sites',
    icon: MonitorSmartphone,
    title: 'Criação de sites',
    description:
      'Sites institucionais e landing pages rápidos, responsivos e otimizados para o Google, feitos para gerar clientes.',
    items: ['Sites e landing pages', 'SEO e performance', 'Hospedagem e domínio'],
    long: 'Criamos sites rápidos, bonitos no celular e preparados para aparecer no Google. O foco é transformar visitas em contatos, com formulário direto para o seu WhatsApp.',
    includes: [
      'Sites institucionais e landing pages',
      'Layout responsivo para celular',
      'Otimização para o Google (SEO)',
      'Formulário integrado ao WhatsApp',
      'Registro de domínio e hospedagem',
      'Atualizações e suporte',
    ],
    audience: 'Empresas que querem se apresentar bem na internet e receber pedidos de orçamento.',
  },
  {
    id: 'seguranca-e-backup',
    icon: ShieldCheck,
    title: 'Segurança e backup',
    description:
      'Proteção dos dados da sua empresa contra vírus, ataques e perdas, com rotinas de backup e adequação à LGPD.',
    items: ['Antivírus e firewall', 'Backup em nuvem', 'Boas práticas de LGPD'],
    long: 'Perder dados ou sofrer um ataque pode parar uma empresa por dias. Montamos proteção em camadas e rotinas de backup que são testadas, para que você consiga voltar a trabalhar rápido.',
    includes: [
      'Antivírus e firewall',
      'Rotinas de backup local e em nuvem',
      'Teste de restauração dos backups',
      'Controle de acessos e senhas',
      'Boas práticas de LGPD',
      'Orientação contra golpes e phishing',
    ],
    audience: 'Qualquer empresa que guarda dados de clientes, financeiro ou documentos importantes.',
  },
]

export const plans = [
  {
    name: 'Avulso',
    tag: 'Para chamados pontuais',
    price: 'Sob consulta',
    note: 'Você paga apenas pelo serviço realizado.',
    highlight: false,
    features: [
      'Atendimento remoto ou presencial',
      'Manutenção de equipamentos',
      'Instalação e configuração',
      'Orçamento antes de começar',
    ],
  },
  {
    name: 'Suporte mensal',
    tag: 'Mais indicado para empresas',
    price: 'Sob consulta',
    note: 'Valor fixo por mês, conforme o número de equipamentos e usuários.',
    highlight: true,
    features: [
      'Suporte técnico aos usuários',
      'Manutenção preventiva programada',
      'Acompanhamento de backup e antivírus',
      'Prioridade no atendimento',
      'Visão geral do seu ambiente de TI',
    ],
  },
  {
    name: 'Projetos sob medida',
    tag: 'Sistemas, sites e infraestrutura',
    price: 'Orçamento por projeto',
    note: 'Escopo, prazo e valor definidos em proposta.',
    highlight: false,
    features: [
      'Levantamento das necessidades',
      'Proposta com escopo, prazo e valor',
      'Entrega em etapas com validação',
      'Suporte após a entrega',
    ],
  },
]

export type Differential = { icon: LucideIcon; title: string; text: string }

export const differentials: Differential[] = [
  { icon: Zap, title: 'Atendimento ágil', text: 'Resposta rápida aos chamados para sua empresa voltar a operar.' },
  { icon: MapPin, title: 'Remoto e presencial', text: 'Resolvemos à distância sempre que possível e vamos até você quando precisa.' },
  { icon: Lock, title: 'Segurança em primeiro lugar', text: 'Boas práticas de proteção de dados em tudo o que fazemos.' },
  { icon: Handshake, title: 'Sob medida e transparente', text: 'Propostas claras, sem letras miúdas, ajustadas ao porte do seu negócio.' },
]

export const steps = [
  { title: 'Diagnóstico', text: 'Entendemos sua operação e identificamos o que precisa de atenção.' },
  { title: 'Proposta', text: 'Você recebe um plano claro, com escopo, prazos e valores.' },
  { title: 'Execução', text: 'Implementamos a solução com o mínimo de impacto na sua rotina.' },
  { title: 'Acompanhamento', text: 'Monitoramos e damos suporte contínuo para tudo seguir funcionando.' },
]

export const faqs = [
  {
    q: 'A Alfabyte atende empresas de qualquer porte?',
    a: 'Sim. Atendemos desde pequenos escritórios e comércios até empresas com vários setores. Montamos a proposta de acordo com o tamanho da sua estrutura e a sua necessidade.',
  },
  {
    q: 'Vocês fazem atendimento remoto e presencial?',
    a: 'Sim. Boa parte dos chamados é resolvida de forma remota, o que agiliza o atendimento. Quando é preciso mexer em equipamentos, rede ou infraestrutura, fazemos a visita presencial.',
  },
  {
    q: 'Como funciona o contrato de suporte mensal?',
    a: 'Você paga um valor fixo por mês e conta com suporte técnico, manutenção preventiva e acompanhamento do seu ambiente de TI. O escopo e a quantidade de atendimentos são definidos com você na proposta.',
  },
  {
    q: 'Também atendem chamados avulsos, sem contrato?',
    a: 'Sim. Você pode solicitar serviços pontuais, como manutenção de um equipamento, instalação de rede ou configuração de servidor, e paga apenas pelo serviço realizado.',
  },
  {
    q: 'Quanto custa desenvolver um sistema ou site?',
    a: 'O valor depende das funcionalidades, integrações e prazo. Depois de uma conversa para entender o projeto, enviamos um orçamento detalhado e sem compromisso.',
  },
  {
    q: 'Quanto tempo leva para criar um site?',
    a: 'Um site institucional ou landing page costuma ficar pronto em poucas semanas, dependendo do conteúdo e das revisões. Sistemas sob medida têm cronograma definido em etapas na proposta.',
  },
  {
    q: 'Vocês ajudam com segurança da informação e LGPD?',
    a: 'Sim. Implementamos antivírus, firewall, controle de acessos e rotinas de backup, além de orientar sua empresa nas boas práticas técnicas de proteção de dados exigidas pela LGPD.',
  },
  {
    q: 'Como solicito um orçamento?',
    a: 'Preencha o formulário de contato desta página ou fale direto pelo WhatsApp. Respondemos o mais rápido possível com os próximos passos.',
  },
]
