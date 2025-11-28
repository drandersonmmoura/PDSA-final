
export interface PDSAData {
  // Identificação do Projeto
  projectTitle: string;
  department: string;
  responsible: string;
  sponsor: string;

  // Fase 1: As Três Questões Fundamentais (Estruturando a Mudança)
  fundamentalQuestion1: string; // O que queremos melhorar? (Objetivo Macro)
  fundamentalQuestion2: string; // Como saberemos que é uma melhoria? (Indicadores)
  fundamentalQuestion3: string; // Quais mudanças podemos fazer? (Estratégias)

  // Fase 2: Ciclo PDSA
  // Plan
  cycleObjective: string; // Objetivo deste ciclo específico
  predictions: string; // Questões e Predições (Hipóteses)
  dataCollectionPlan: string; // Plano de Coleta (Quem, Onde, Quando, Como)

  // Do
  startDate: string;
  endDate: string;
  executionDetails: string; // Execução do planejado
  observations: string; // O que saiu errado/inesperado

  // Study
  dataAnalysis: string; // Análise dos dados coletados
  comparison: string; // Comparação Resultados vs. Predições
  knowledgeSummary: string; // Resumo do Conhecimento

  // Act
  nextSteps: 'adopt' | 'adapt' | 'abandon';
  nextCycleObjective: string; // Objetivo do Próximo Ciclo ou Plano de Implementação
}

export type PDSAStep = 'fundamentals' | 'plan' | 'do' | 'study' | 'act' | 'report';

export interface ExpertTip {
  title: string;
  content: string;
  icon: string;
}

export const INITIAL_DATA: PDSAData = {
  projectTitle: '',
  department: '',
  responsible: '',
  sponsor: '',
  fundamentalQuestion1: '',
  fundamentalQuestion2: '',
  fundamentalQuestion3: '',
  cycleObjective: '',
  predictions: '',
  dataCollectionPlan: '',
  startDate: new Date().toISOString().split('T')[0],
  endDate: '',
  executionDetails: '',
  observations: '',
  dataAnalysis: '',
  comparison: '',
  knowledgeSummary: '',
  nextSteps: 'adapt',
  nextCycleObjective: ''
};
