import type { WhatItem } from '@/data/types'

/* Conteúdo da Lifting Electric & Instrumentation — fonte: apresentação institucional (2026). */

/** Nosso escopo: as quatro frentes de atuação. */
export const ESCOPO: readonly WhatItem[] = [
  { num: '01', titulo: 'Motores convencionais e “Ex”', desc: 'Manutenção e reparo em motores convencionais e à prova de explosão, com testes elétricos e relatório completo.' },
  { num: '02', titulo: 'NR-10 e NR-12', desc: 'Inspeções, prontuários e adequações para manter instalações e máquinas em conformidade.' },
  { num: '03', titulo: 'Projetos e instalações em E&I', desc: 'Projetos, instalações e manutenções em elétrica e instrumentação, em terra ou embarcado.' },
  { num: '04', titulo: 'Empresa e profissionais certificados', desc: 'Sistema de gestão ISO 9001, 14001 e 45001 e acreditação nas normas IEC NBR 60079-17 e 60079-19.' },
]

/** Linha do tempo da empresa. */
export const MARCOS: readonly WhatItem[] = [
  { num: '1993', titulo: 'Fundação', desc: 'Empresa fundada pelo Sr. Claudius Carvalhal para atender o mercado de manutenção de elevadores.' },
  { num: '2018', titulo: 'Nova sociedade', desc: 'Amanda Carvalhal, Nathalia Carvalhal e Marcus Moura assumem a sociedade da empresa.' },
  { num: '2024', titulo: 'Certificação “Ex” e Instituto', desc: 'Tripla certificação “Ex” nas normas IEC NBR 60079-17 e 60079-19 e inauguração do Instituto de Ensino Lifting.' },
]

/** O que a oficina de reparos “Ex” executa. */
export const OFICINA_EX = [
  'Testes elétricos com relatório completo de resultados',
  'Rebobinamento corretivo',
  'Manutenção preventiva',
  'Tratamento de motores',
  'Rastreabilidade total exigida pelos organismos certificadores',
] as const

export type CategoriaServico = 'inspecao' | 'nr' | 'manutencao' | 'instalacao'

export const CATEGORIAS: readonly { id: CategoriaServico; label: string }[] = [
  { id: 'inspecao', label: 'Inspeção e calibração' },
  { id: 'nr', label: 'NR-10 e NR-12' },
  { id: 'manutencao', label: 'Manutenção' },
  { id: 'instalacao', label: 'Instalação e montagem' },
]

export type ServicoEletrica = {
  categoria: CategoriaServico
  titulo: string
  /** Requisitos legais / normas aplicáveis. */
  requisitos: readonly string[]
  /** Entregáveis ao cliente. Vazio quando a apresentação não lista. */
  entregaveis: readonly string[]
}

/** Escopo de serviços completo, com requisito legal e entregáveis de cada um. */
export const SERVICOS: readonly ServicoEletrica[] = [
  // Inspeção e calibração
  {
    categoria: 'inspecao',
    titulo: 'Inspeção de equipamentos “Ex”',
    requisitos: ['ABNT NBR IEC 60079-17', 'NR-10'],
    entregaveis: ['Relatório final', 'Relatório individual de equipamentos', 'Mapa de localização', 'Inventário de equipamentos', 'RDT', 'RDG', 'ART'],
  },
  {
    categoria: 'inspecao',
    titulo: 'Inspeção e calibração de medidores de painel',
    requisitos: ['ISO 17025:2017', 'ISO 10012'],
    entregaveis: ['Relatório final', 'Certificados de calibração', 'ART'],
  },
  {
    categoria: 'inspecao',
    titulo: 'Inspeção de iluminância',
    requisitos: ['NR-17 (5.3.3)', 'NBR 61892'],
    entregaveis: ['Relatório final', 'Relatório individual', 'ART'],
  },
  {
    categoria: 'inspecao',
    titulo: 'Teste de isolação em EPI, EPC e ferramentas e calibração de instrumentos',
    requisitos: ['NR-6', 'NR-10'],
    entregaveis: ['Relatório final', 'Mapa de controle', 'Relatório de descarte', 'Certificados de calibração', 'Relatório individual', 'RDI', 'ART'],
  },
  {
    categoria: 'inspecao',
    titulo: 'Laboratório móvel',
    requisitos: ['ABNT NBR ISO/IEC 17025'],
    entregaveis: [],
  },
  {
    categoria: 'inspecao',
    titulo: 'Inspeção termográfica',
    requisitos: ['NR-10', 'ABNT NBR 16818', 'NBR 16554', 'NBR 16292', 'NBR 15572'],
    entregaveis: ['Relatório final', 'Relatório individual', 'Lista de equipamentos', 'RDI', 'ART'],
  },
  {
    categoria: 'inspecao',
    titulo: 'Inspeção, medição e reparo de aterramento e continuidade metálica',
    requisitos: ['ABNT NBR IEC 61892', 'NBR IEC 61892-1'],
    entregaveis: ['Relatório final', 'Relatório individual', 'Lista de equipamentos', 'RDI', 'ART'],
  },

  // NR-10 e NR-12
  {
    categoria: 'nr',
    titulo: 'Inspeção de requisitos de NR-10',
    requisitos: ['NR-10'],
    entregaveis: ['Relatório final', 'Planilha de requisitos de NR-10', 'RDI', 'ART'],
  },
  {
    categoria: 'nr',
    titulo: 'Prontuário de NR-10',
    requisitos: ['NR-10'],
    entregaveis: ['Elaboração do PIE', 'Cartas de autorização', 'Análise da documentação dos colaboradores', 'Elaboração de RTI', 'ART'],
  },
  {
    categoria: 'nr',
    titulo: 'Adequação de NR-12',
    requisitos: ['NR-12', 'NBR 14153'],
    entregaveis: ['Relatório final', 'Análise de risco antes e depois da adequação', 'Levantamento para adequação', 'ART'],
  },

  // Manutenção
  {
    categoria: 'manutencao',
    titulo: 'Manutenção de disjuntores BT',
    requisitos: ['NBR IEC 60898-3'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'manutencao',
    titulo: 'Manutenção de disjuntores AT',
    requisitos: ['NBR IEC 60898-3'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'manutencao',
    titulo: 'Manutenção de LV & HV switchboards',
    requisitos: ['NBR IEC 60439-1'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'manutencao',
    titulo: 'Manutenção de transformadores',
    requisitos: ['NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'manutencao',
    titulo: 'Calibração e ajuste de relés de proteção',
    requisitos: ['NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'manutencao',
    titulo: 'Manutenção de motores a bordo',
    requisitos: ['NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },

  // Instalação e montagem
  {
    categoria: 'instalacao',
    titulo: 'Montagem, venda e manutenção de painéis elétricos e de automação',
    requisitos: ['NBR IEC 61439', 'NR-10', 'ISO 9001', 'NBR 5410'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Instalação e manutenção elétrica e de instrumentação com acesso por cordas',
    requisitos: ['NR-10', 'NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Instalação de caminhos mecânicos',
    requisitos: ['NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Lançamento de cabos',
    requisitos: ['NBR IEC 61892'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Instalação e manutenção de luminárias',
    requisitos: ['NR-17', 'NR-10'],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Montagem de rede tubing',
    requisitos: [],
    entregaveis: ['Relatório final', 'RDO'],
  },
  {
    categoria: 'instalacao',
    titulo: 'Serviços em fibra óptica',
    requisitos: ['Certificação', 'Teste de perda', 'Reparos em fibra óptica'],
    entregaveis: ['Relatório fotográfico bilíngue'],
  },
]

/** Certificações e acreditações. */
export const CERTIFICACOES = [
  {
    titulo: 'Sistema de gestão integrado',
    selos: ['ISO 9001', 'ISO 14001', 'ISO 45001'],
    desc: 'Qualidade, meio ambiente, saúde e segurança ocupacional certificados em padrões internacionais.',
  },
  {
    titulo: 'Serviços em equipamentos “Ex”',
    selos: ['ABNT NBR IEC 60079-17', 'ABNT NBR IEC 60079-19'],
    desc: 'Inspeção, manutenção e reparo que preservam a integridade dos tipos de proteção “Ex” de cada equipamento.',
  },
  {
    titulo: 'Acreditações e reconhecimentos',
    selos: ['CGCRE CAL 0704', 'ABNT', 'ABENDI'],
    desc: 'Acreditada pela CGCRE, filiada à ABNT e reconhecida como centro de treinamento oficial da ABENDI.',
  },
] as const

/** Espaços da base de apoio marítimo e offshore. */
export const BASE_APOIO = [
  'Píer e marina na Baía de Guanabara',
  'Área externa para logística',
  'Galpão industrial e armazém',
  'Centro de treinamento',
  'Salas comerciais',
  'Área comum e de lazer',
] as const

export const NAV_ELETRICA = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Certificações', href: '#certificacoes' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Contato', href: '#contato' },
]
