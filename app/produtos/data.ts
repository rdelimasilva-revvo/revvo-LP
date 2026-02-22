export interface ProductFeature {
  title: string
  description: string
}

export interface ProductData {
  slug: string
  badge: string
  title: string
  subtitle: string
  headline: string
  description: string
  features: ProductFeature[]
  aiFeatures: ProductFeature[]
  gradient: string
  glowColor: string
  ctaHeadline: string
  ctaText: string
}

export const products: ProductData[] = [
  {
    slug: 'trade',
    badge: 'Trade',
    title: 'Revvo Trade',
    subtitle: 'Negocie recebíveis com fluxo integrado ao ERP',
    headline: 'Negocie recebíveis com fluxo integrado ao ERP',
    description:
      'Plataforma de negociação para risco sacado e desconto de recebíveis. Operação integrada ao ERP, com mensageria automatizada e pronta para escala enterprise-grade.',
    features: [
      {
        title: 'Risco sacado integrado',
        description:
          'Operação de antecipação conectada diretamente ao ERP, sem retrabalho manual ou conciliação externa.',
      },
      {
        title: 'Desconto de recebíveis',
        description:
          'Negocie títulos com múltiplos credores em fluxo contínuo, com visibilidade total da operação.',
      },
      {
        title: 'Mensageria via API/arquivos',
        description:
          'Integração flexível por API REST ou troca de arquivos, adaptando-se à maturidade tecnológica de cada parceiro.',
      },
      {
        title: 'Reconciliação automática',
        description:
          'Conciliação automática entre ERP, banco e registradoras — eliminando gaps operacionais.',
      },
      {
        title: 'Escala enterprise-grade',
        description:
          'Infraestrutura pronta para processar alto volume de operações com segurança e performance.',
      },
      {
        title: 'Múltiplos credores conectados',
        description:
          'Rede de credores pré-integrada para maximizar liquidez e competitividade nas negociações.',
      },
    ],
    aiFeatures: [
      {
        title: 'Recomendação de spread em tempo real',
        description:
          'Agente analisa condições de mercado, histórico do sacado e volume para sugerir spreads otimizados automaticamente.',
      },
      {
        title: 'Automação de matching credor-título',
        description:
          'IA conecta títulos ao credor com melhor fit (taxa, apetite, prazo), eliminando negociação manual.',
      },
      {
        title: 'Alertas preditivos de liquidez',
        description:
          'Monitoramento contínuo que antecipa janelas de liquidez e sugere momentos ideais para negociação.',
      },
    ],
    gradient: 'from-revvo-accent to-revvo-softblue',
    glowColor: 'rgba(74, 144, 217, 0.18)',
    ctaHeadline: 'Pronto para transformar sua operação de recebíveis?',
    ctaText:
      'Fale com um especialista e descubra como o Revvo Trade pode integrar sua negociação de recebíveis ao ERP com segurança e escala.',
  },
  {
    slug: 'collateral',
    badge: 'Collateral',
    title: 'Revvo Collateral',
    subtitle: 'Opere garantias de recebíveis com governança',
    headline: 'Opere garantias de recebíveis com governança',
    description:
      'Infra com múltiplos casos de uso: recuperar PDD, dar crédito com garantia ou usar recebível como meio de pagamento. Fluxo conectado a ERP e camada regulatória.',
    features: [
      {
        title: 'Recuperação de PDD',
        description:
          'Utilize recebíveis como garantia para recuperar provisões para devedores duvidosos de forma estruturada.',
      },
      {
        title: 'Crédito com garantia',
        description:
          'Desbloqueie linhas de crédito usando recebíveis como colateral, reduzindo risco e melhorando condições.',
      },
      {
        title: 'Recebível como meio de pagamento',
        description:
          'Use recebíveis como instrumento de pagamento em cadeia, otimizando o capital de giro.',
      },
      {
        title: 'Fluxo conectado ERP + registradoras',
        description:
          'Integração nativa com ERPs e registradoras para governança completa do ciclo de garantias.',
      },
      {
        title: 'Dados prontos para IA',
        description:
          'Base de dados estruturada e contínua, pronta para alimentar modelos de risco e inteligência artificial.',
      },
      {
        title: 'Gestão escritural',
        description:
          'Controle escritural completo das garantias com rastreabilidade e auditoria integradas.',
      },
    ],
    aiFeatures: [
      {
        title: 'Scoring dinâmico de garantias',
        description:
          'Agente avalia e reclassifica garantias continuamente com base em comportamento de pagamento e dados de mercado.',
      },
      {
        title: 'Otimização automática de colateral',
        description:
          'IA recomenda a melhor composição de garantias para maximizar valor e reduzir haircut.',
      },
      {
        title: 'Detecção de oportunidades de PDD',
        description:
          'Identificação proativa de recebíveis elegíveis para recuperação de PDD com base em padrões históricos.',
      },
    ],
    gradient: 'from-revvo-softblue to-revvo-blue',
    glowColor: 'rgba(29, 81, 140, 0.2)',
    ctaHeadline: 'Quer operar garantias com controle total?',
    ctaText:
      'Fale com um especialista e veja como o Revvo Collateral estrutura suas operações de garantia com governança e integração ao ERP.',
  },
  {
    slug: 'insights',
    badge: 'Insights',
    title: 'Revvo Insights',
    subtitle: 'Decisão de crédito com visão completa de carteira',
    headline: 'Decisão de crédito com visão completa de carteira',
    description:
      'Motor de análise para concessão de crédito em vendas B2B a prazo. Monitoramento contínuo de carteira com data lake financeiro próprio.',
    features: [
      {
        title: 'Motor de análise de concessão',
        description:
          'Análise automatizada para decisão de crédito, combinando dados internos e externos em tempo real.',
      },
      {
        title: 'Monitoramento contínuo de carteira',
        description:
          'Acompanhe a saúde da carteira de recebíveis com alertas e indicadores atualizados continuamente.',
      },
      {
        title: 'Data lake financeiro próprio',
        description:
          'Base de dados unificada com histórico completo de operações, pronta para análises avançadas.',
      },
      {
        title: 'Scoring proprietário',
        description:
          'Modelo de scoring desenvolvido com dados reais de operação, mais preciso que bureaus tradicionais.',
      },
      {
        title: 'Integração profunda ao ERP',
        description:
          'Dados fluem diretamente do ERP sem jornada paralela — análise com informação sempre atualizada.',
      },
      {
        title: 'Base para IA e risco',
        description:
          'Fundação de dados estruturada para alimentar modelos preditivos de risco e inteligência artificial.',
      },
    ],
    aiFeatures: [
      {
        title: 'Análise preditiva de inadimplência',
        description:
          'Modelo agêntico que monitora sinais de deterioração e antecipa defaults antes que ocorram.',
      },
      {
        title: 'Recomendação de limite dinâmico',
        description:
          'Agente ajusta limites de crédito automaticamente com base em comportamento real do cliente e condições de mercado.',
      },
      {
        title: 'Monitoramento contínuo de carteira',
        description:
          'Vigilância 24/7 da carteira com alertas inteligentes e recomendações de ação para o gestor.',
      },
    ],
    gradient: 'from-revvo-accent to-revvo-blue',
    glowColor: 'rgba(74, 144, 217, 0.15)',
    ctaHeadline: 'Quer tomar decisões de crédito com mais inteligência?',
    ctaText:
      'Fale com um especialista e descubra como o Revvo Insights transforma seus dados de carteira em vantagem competitiva.',
  },
  {
    slug: 'regulatory',
    badge: 'Regulatory',
    title: 'Revvo Regulatory',
    subtitle: 'Compliance e auditoria como parte do fluxo, não como etapa separada',
    headline: 'Compliance e auditoria como parte do fluxo, não como etapa separada',
    description:
      'Lastro digital, domicílio bancário, escrituração e conexão com registradoras — ativos automaticamente em Trade, Collateral e Insights. A fundação regulatória que opera junto com o negócio.',
    features: [
      {
        title: 'Lastro digital',
        description:
          'Registro e rastreamento de lastro em tempo real, garantindo a integridade de cada operação com trilha de auditoria completa.',
      },
      {
        title: 'Domicílio bancário',
        description:
          'Gestão automatizada de domicílio bancário integrada ao fluxo operacional, sem processos manuais ou planilhas paralelas.',
      },
      {
        title: 'Escrituração integrada',
        description:
          'Escrituração contínua e automatizada, conectada diretamente às operações de Trade e Collateral sem retrabalho.',
      },
      {
        title: 'Conexão com registradoras',
        description:
          'Integração nativa com registradoras de recebíveis — registro, consulta e conciliação automatizados.',
      },
      {
        title: 'Compliance automatizado',
        description:
          'Regras de compliance aplicadas dentro do fluxo operacional, eliminando verificações manuais e reduzindo risco regulatório.',
      },
      {
        title: 'Auditoria contínua',
        description:
          'Trilha de auditoria completa e imutável para cada operação, pronta para fiscalização e governança corporativa.',
      },
    ],
    aiFeatures: [
      {
        title: 'Validação automática de compliance',
        description:
          'Agente verifica conformidade regulatória em cada operação antes da execução, sem intervenção humana.',
      },
      {
        title: 'Reconciliação inteligente com registradoras',
        description:
          'IA identifica e resolve divergências entre registros internos e registradoras automaticamente.',
      },
      {
        title: 'Auditoria preditiva',
        description:
          'Monitoramento contínuo que antecipa riscos regulatórios e sugere ações corretivas antes de fiscalizações.',
      },
    ],
    gradient: 'from-revvo-blue to-revvo-softblue',
    glowColor: 'rgba(29, 81, 140, 0.2)',
    ctaHeadline: 'Quer operar com compliance integrado ao fluxo?',
    ctaText:
      'Fale com um especialista e descubra como o Revvo Regulatory transforma compliance de obstáculo em vantagem operacional.',
  },
]

export function getProductBySlug(slug: string): ProductData | undefined {
  return products.find((p) => p.slug === slug)
}
