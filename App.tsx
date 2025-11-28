
import React, { useState, useRef } from 'react';
import { INITIAL_DATA, PDSAData, ExpertTip } from './types';
import { FormInput, FormTextArea, FormSelect } from './components/InputFields';
import { Report } from './components/Report';
import { 
  ClipboardList, 
  PlayCircle, 
  LineChart, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Printer, 
  LayoutList,
  Stethoscope,
  Lightbulb,
  FolderGit2
} from 'lucide-react';

// Dictionaries for Expert Tips - Updated based on Didactic Material
const EXPERT_TIPS: Record<string, ExpertTip> = {
  default: {
    title: "Guia de Melhoria PDSA",
    content: "Este guia segue o método oficial de melhoria. Comece identificando o projeto e respondendo às Três Questões Fundamentais.",
    icon: "info"
  },
  // Project Info
  projectTitle: {
    title: "Título do PDSA",
    content: "Dê um nome curto e significativo ao seu projeto de melhoria (Ex: Redução de Infecção em UTI).",
    icon: "folder"
  },
  department: {
    title: "Setor / Departamento",
    content: "Identifique a área onde o teste de mudança será realizado.",
    icon: "map-pin"
  },
  responsible: {
    title: "Responsável (Líder)",
    content: "Quem é a pessoa conduzindo este ciclo específico? É importante ter um 'dono' do teste.",
    icon: "user"
  },
  sponsor: {
    title: "Patrocinador",
    content: "Quem é o gestor ou diretor que apoia este projeto, remove barreiras e provê recursos?",
    icon: "shield"
  },

  // Phase 1: Fundamentals
  fundamentalQuestion1: {
    title: "1. O que queremos melhorar?",
    content: "Defina o objetivo do esforço (não apenas do ciclo). Use a estrutura padrão: Verbo (aumentar/diminuir) + Indicador + 'em quanto' + 'onde' + 'até quando'. Ex: 'Diminuir o tempo de espera na triagem em 20% até Dezembro'.",
    icon: "target"
  },
  fundamentalQuestion2: {
    title: "2. Como saberemos que é uma melhoria?",
    content: "Defina as métricas (indicadores). A resposta só vem com dados. Um bom indicador está ligado a um processo e é baseado em dados confiáveis.",
    icon: "chart"
  },
  fundamentalQuestion3: {
    title: "3. Quais mudanças podemos fazer?",
    content: "Liste as estratégias para impactar o indicador. Use: Análise crítica, Tecnologia, Criatividade ou Benchmarking. Nunca existe apenas uma mudança disponível.",
    icon: "list"
  },
  
  // Phase 2: PDSA Cycle
  // Plan
  cycleObjective: {
    title: "Objetivo do Ciclo (Teste)",
    content: "Defina o que você pretende verificar COM ESTE EXPERIMENTO específico. O Ciclo PDSA é o motor para gerar conhecimento. Ex: 'Verificar se o novo formulário reduz erros de preenchimento'.",
    icon: "flag"
  },
  predictions: {
    title: "Questões e Predições (Hipóteses)",
    content: "Determine o que você ESPERA que aconteça. Seja específico e quantificável. Ex: 'Espero que o erro caia para menos de 5%'. Isso cria a base para a etapa de Estudo.",
    icon: "help-circle"
  },
  dataCollectionPlan: {
    title: "Plano de Coleta de Dados",
    content: "Quem? O que? Onde? Quando? Como? Defina como os dados serão registrados e analisados (antecipe gráficos). Prepare-se para observar o que pode dar errado.",
    icon: "clipboard"
  },

  // Do
  executionDetails: {
    title: "Execução",
    content: "Execute o que foi planejado. Comece a analisar os dados assim que começar a coletá-los.",
    icon: "play"
  },
  observations: {
    title: "Observação",
    content: "Anote o que saiu errado ou se ocorreu algo que não fazia parte do plano. O inesperado gera tanto aprendizado quanto o sucesso.",
    icon: "eye"
  },

  // Study
  dataAnalysis: {
    title: "Análise de Dados",
    content: "Complete a análise dos dados coletados. Utilize gráficos se possível para visualizar a tendência.",
    icon: "bar-chart"
  },
  comparison: {
    title: "Comparação (O momento da verdade)",
    content: "Compare os resultados obtidos com o que foi previsto nas predições (Plan). As hipóteses se confirmaram?",
    icon: "git-compare"
  },
  knowledgeSummary: {
    title: "Resumo do Conhecimento",
    content: "Resuma o conhecimento obtido neste ciclo. O que aprendemos sobre o processo? As questões formuladas foram respondidas?",
    icon: "book-open"
  },

  // Act
  nextSteps: {
    title: "Decisão",
    content: "Adotar (sucesso, expandir), Adaptar (parcial, ajustar e rodar novo ciclo) ou Abandonar (falha, descartar ideia).",
    icon: "check-square"
  },
  nextCycleObjective: {
    title: "Próximo Ciclo (Conectando os Ciclos)",
    content: "Defina o objetivo do próximo PDSA. Se a mudança foi vitoriosa, o próximo ciclo pode ser de implementação em maior escala. O PDSA é contínuo.",
    icon: "repeat"
  }
};

const STEPS = [
  { id: 0, key: 'fundamentals', label: 'Fundamentos', icon: LayoutList, color: 'bg-purple-100 text-purple-600 border-purple-200' },
  { id: 1, key: 'plan', label: 'Plan', icon: ClipboardList, color: 'bg-red-100 text-red-600 border-red-200' },
  { id: 2, key: 'do', label: 'Do', icon: PlayCircle, color: 'bg-yellow-100 text-yellow-600 border-yellow-200' },
  { id: 3, key: 'study', label: 'Study', icon: LineChart, color: 'bg-blue-100 text-blue-600 border-blue-200' },
  { id: 4, key: 'act', label: 'Act', icon: CheckCircle2, color: 'bg-green-100 text-green-600 border-green-200' },
  { id: 5, key: 'report', label: 'Relatório', icon: Printer, color: 'bg-slate-100 text-slate-600 border-slate-200' }
];

export default function App() {
  const [data, setData] = useState<PDSAData>(INITIAL_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeTipKey, setActiveTipKey] = useState<string>('default');
  
  const reportRef = useRef<HTMLDivElement>(null);

  const updateField = (field: keyof PDSAData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleFocus = (field: string) => {
    if (EXPERT_TIPS[field]) {
      setActiveTipKey(field);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));
  
  const handleExportPDF = () => {
    if (!reportRef.current) return;

    const printWindow = window.open('', '_blank', 'width=1000,height=900,scrollbars=yes');
    if (!printWindow) {
      alert("Por favor, permita pop-ups para exportar o relatório.");
      return;
    }

    const content = reportRef.current.innerHTML;

    printWindow.document.open();
    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>Relatório PDSA - @IALLMED</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
          body {
            font-family: 'Inter', sans-serif;
            background-color: white;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          svg { display: inline-block; vertical-align: middle; }
          @media print {
            @page { 
              margin-top: 2.5cm;
              margin-bottom: 1.5cm;
              margin-left: 1.5cm;
              margin-right: 1.5cm;
              size: auto; 
            }
            body { margin: 0; }
          }
        </style>
      </head>
      <body class="bg-white">
        <div class="p-8">
          ${content}
        </div>
        <script>
          setTimeout(() => {
            window.print();
          }, 1500);
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const activeTip = EXPERT_TIPS[activeTipKey] || EXPERT_TIPS['default'];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      <div style={{ display: 'none' }}>
        <div ref={reportRef}>
           <Report data={data} />
        </div>
      </div>
      
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-slate-800 leading-none">Guia PDSA</h1>
                <p className="text-[10px] text-slate-400 font-semibold tracking-widest mt-1">@IALLMED</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
             <div className="text-right">
                <p className="text-xs text-slate-400">FASE ATUAL</p>
                <p className="text-sm font-semibold text-blue-600">
                    {STEPS[currentStep].label}
                </p>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full p-4 md:p-6 gap-6">
        
        <div className={`flex-grow transition-all duration-300 ${currentStep === 5 ? 'w-full' : 'md:w-2/3'}`}>
            
            {/* Wizard Steps Progress */}
            <div className="mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm no-print overflow-x-auto">
               <div className="flex items-center justify-between min-w-[360px]">
                  {STEPS.map((step, index) => {
                      const Icon = step.icon;
                      const isActive = index === currentStep;
                      const isCompleted = index < currentStep;
                      
                      return (
                          <div key={step.id} className="flex flex-col items-center relative z-10 w-20">
                              <div 
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 mb-2
                                    ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' : 
                                      isCompleted ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}
                                `}
                              >
                                  <Icon size={20} />
                              </div>
                              <span className={`text-[10px] uppercase font-bold ${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                                  {step.label}
                              </span>
                              {index !== STEPS.length - 1 && (
                                  <div className={`absolute top-5 left-1/2 w-full h-0.5 -z-10 
                                      ${isCompleted ? 'bg-blue-200' : 'bg-slate-100'}`} style={{width: 'calc(100% + 2rem)'}} 
                                  />
                              )}
                          </div>
                      )
                  })}
               </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[500px] flex flex-col print:shadow-none print:border-none">
                
                <div className="p-6 md:p-8 flex-grow">
                    
                    {/* FUNDAMENTALS STEP */}
                    {currentStep === 0 && (
                        <div className="animate-fade-in space-y-6">
                            
                            {/* Project Identification Section */}
                            <div className="bg-slate-50 p-5 rounded-lg border border-slate-100 mb-6">
                                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <FolderGit2 className="w-4 h-4" /> Identificação do Projeto
                                </h2>
                                <FormInput 
                                    label="Título do PDSA" 
                                    value={data.projectTitle} 
                                    onChange={(e) => updateField('projectTitle', e.target.value)} 
                                    onFocus={() => handleFocus('projectTitle')}
                                    placeholder="Ex: Redução de Infecção na UTI"
                                />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <FormInput 
                                        label="Setor" 
                                        value={data.department} 
                                        onChange={(e) => updateField('department', e.target.value)} 
                                        onFocus={() => handleFocus('department')}
                                        placeholder="Ex: UTI Adulto"
                                    />
                                    <FormInput 
                                        label="Responsável" 
                                        value={data.responsible} 
                                        onChange={(e) => updateField('responsible', e.target.value)} 
                                        onFocus={() => handleFocus('responsible')}
                                        placeholder="Nome do Líder"
                                    />
                                    <FormInput 
                                        label="Patrocinador" 
                                        value={data.sponsor} 
                                        onChange={(e) => updateField('sponsor', e.target.value)} 
                                        onFocus={() => handleFocus('sponsor')}
                                        placeholder="Nome do Gestor"
                                    />
                                </div>
                            </div>

                            <hr className="border-slate-100" />

                            <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <span className="text-purple-600">Fase 1:</span> Estruturando a Mudança
                            </h2>
                            <p className="text-slate-500 mb-6">Responda às Três Questões Fundamentais antes de iniciar o ciclo.</p>
                            
                            <FormTextArea 
                                label="1. O que queremos melhorar? (Objetivo do Projeto)" 
                                value={data.fundamentalQuestion1} 
                                onChange={(e) => updateField('fundamentalQuestion1', e.target.value)} 
                                onFocus={() => handleFocus('fundamentalQuestion1')}
                                placeholder="Verbo + Indicador + Quantidade + Onde + Prazo"
                                rows={3}
                            />
                            <FormTextArea 
                                label="2. Como saberemos que a mudança é uma melhoria? (Métricas)" 
                                value={data.fundamentalQuestion2} 
                                onChange={(e) => updateField('fundamentalQuestion2', e.target.value)} 
                                onFocus={() => handleFocus('fundamentalQuestion2')}
                                placeholder="Quais dados coletaremos para provar o sucesso?"
                                rows={3}
                            />
                            <FormTextArea 
                                label="3. Quais mudanças podemos fazer? (Estratégias)" 
                                value={data.fundamentalQuestion3} 
                                onChange={(e) => updateField('fundamentalQuestion3', e.target.value)} 
                                onFocus={() => handleFocus('fundamentalQuestion3')}
                                placeholder="Análise crítica, tecnologia, criatividade..."
                                rows={3}
                            />
                        </div>
                    )}

                    {/* PLAN STEP */}
                    {currentStep === 1 && (
                        <div className="animate-fade-in space-y-6">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <span className="text-red-500">P</span>lan: Planejamento do Ciclo
                            </h2>
                            <p className="text-slate-500 mb-6">Formule suas hipóteses e o plano deste experimento específico.</p>
                            
                            <FormTextArea 
                                label="Objetivo do Ciclo (O que verificar neste teste?)" 
                                value={data.cycleObjective} 
                                onChange={(e) => updateField('cycleObjective', e.target.value)} 
                                onFocus={() => handleFocus('cycleObjective')}
                                placeholder="Ex: Verificar se o novo protocolo reduz erros na recepção."
                                rows={3}
                            />
                            <FormTextArea 
                                label="Questões e Predições (Hipóteses)" 
                                value={data.predictions} 
                                onChange={(e) => updateField('predictions', e.target.value)} 
                                onFocus={() => handleFocus('predictions')}
                                placeholder="O que você espera que aconteça? Seja quantitativo."
                                rows={3}
                            />
                            <FormTextArea 
                                label="Plano de Coleta de Dados (5W1H)" 
                                value={data.dataCollectionPlan} 
                                onChange={(e) => updateField('dataCollectionPlan', e.target.value)} 
                                onFocus={() => handleFocus('dataCollectionPlan')}
                                placeholder="Quem coletará? O que? Quando? Como?"
                                rows={4}
                            />
                        </div>
                    )}

                    {/* DO STEP */}
                    {currentStep === 2 && (
                        <div className="animate-fade-in space-y-6">
                             <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <span className="text-yellow-500">D</span>o: Execução
                            </h2>
                            <p className="text-slate-500 mb-6">Realize o experimento e colete os dados.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormInput 
                                    label="Data de Início" 
                                    type="date"
                                    value={data.startDate} 
                                    onChange={(e) => updateField('startDate', e.target.value)} 
                                    onFocus={() => handleFocus('executionDetails')}
                                />
                                <FormInput 
                                    label="Data de Término" 
                                    type="date"
                                    value={data.endDate} 
                                    onChange={(e) => updateField('endDate', e.target.value)} 
                                    onFocus={() => handleFocus('executionDetails')}
                                />
                            </div>
                            <FormTextArea 
                                label="Execução (O que foi feito?)" 
                                value={data.executionDetails} 
                                onChange={(e) => updateField('executionDetails', e.target.value)} 
                                onFocus={() => handleFocus('executionDetails')}
                                placeholder="Descreva a execução do planejado."
                                rows={5}
                            />
                             <FormTextArea 
                                label="Observações (O que saiu errado?)" 
                                value={data.observations} 
                                onChange={(e) => updateField('observations', e.target.value)} 
                                onFocus={() => handleFocus('observations')}
                                placeholder="Anote imprevistos ou falhas no processo."
                                rows={4}
                            />
                        </div>
                    )}

                    {/* STUDY STEP */}
                    {currentStep === 3 && (
                         <div className="animate-fade-in space-y-6">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <span className="text-blue-500">S</span>tudy: Estudo
                            </h2>
                            <p className="text-slate-500 mb-6">Compare resultados com predições e gere conhecimento.</p>

                            <FormTextArea 
                                label="Análise de Dados" 
                                value={data.dataAnalysis} 
                                onChange={(e) => updateField('dataAnalysis', e.target.value)} 
                                onFocus={() => handleFocus('dataAnalysis')}
                                placeholder="Insira os dados coletados e tendências."
                                rows={4}
                            />
                            <FormTextArea 
                                label="Comparação: Resultados vs. Predições" 
                                value={data.comparison} 
                                onChange={(e) => updateField('comparison', e.target.value)} 
                                onFocus={() => handleFocus('comparison')}
                                placeholder="O resultado bateu com a hipótese do 'Plan'? Por que sim/não?"
                                rows={4}
                            />
                            <FormTextArea 
                                label="Resumo do Conhecimento" 
                                value={data.knowledgeSummary} 
                                onChange={(e) => updateField('knowledgeSummary', e.target.value)} 
                                onFocus={() => handleFocus('knowledgeSummary')}
                                placeholder="O que aprendemos sobre o processo neste ciclo?"
                                rows={4}
                            />
                        </div>
                    )}

                    {/* ACT STEP */}
                    {currentStep === 4 && (
                         <div className="animate-fade-in space-y-6">
                             <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <span className="text-green-500">A</span>ct: Ação
                            </h2>
                            <p className="text-slate-500 mb-6">Decida o futuro da mudança e o próximo ciclo.</p>

                            <FormSelect 
                                label="Decisão Estratégica"
                                value={data.nextSteps}
                                onChange={(e) => updateField('nextSteps', e.target.value as any)}
                                onFocus={() => handleFocus('nextSteps')}
                                options={[
                                    { value: 'adopt', label: 'Adotar (Implementar a mudança em maior escala)' },
                                    { value: 'adapt', label: 'Adaptar (Ajustar e rodar novo ciclo)' },
                                    { value: 'abandon', label: 'Abandonar (Ideia descartada)' }
                                ]}
                            />
                             <FormTextArea 
                                label="Objetivo do Próximo Ciclo (O que vem a seguir?)" 
                                value={data.nextCycleObjective} 
                                onChange={(e) => updateField('nextCycleObjective', e.target.value)} 
                                onFocus={() => handleFocus('nextCycleObjective')}
                                placeholder="Defina o objetivo do próximo PDSA para manter a melhoria contínua."
                                rows={6}
                            />
                        </div>
                    )}

                    {/* REPORT VIEW */}
                    {currentStep === 5 && (
                        <div className="animate-fade-in">
                            <Report data={data} />
                        </div>
                    )}
                </div>

                {/* Navigation Buttons */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between no-print">
                    <button 
                        onClick={prevStep} 
                        disabled={currentStep === 0}
                        className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors
                            ${currentStep === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-200'}
                        `}
                    >
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Voltar
                    </button>

                    {currentStep < 5 ? (
                         <button 
                            onClick={nextStep}
                            className="flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-md shadow-blue-200 transition-all hover:scale-105 active:scale-95"
                         >
                            Próximo
                            <ChevronRight className="w-5 h-5 ml-2" />
                         </button>
                    ) : (
                        <button 
                            onClick={handleExportPDF}
                            className="flex items-center px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-semibold shadow-lg transition-all hover:scale-105 active:scale-95"
                         >
                            <Printer className="w-5 h-5 mr-2" />
                            Exportar PDF
                         </button>
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Expert Tips */}
        {currentStep !== 5 && (
            <div className="hidden md:block w-1/3 no-print">
                <div className="sticky top-24 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-yellow-500" />
                        <h3 className="font-bold text-slate-700">Conceito do Método</h3>
                    </div>
                    <div className="p-6">
                        <div className="mb-4">
                            <h4 className="text-lg font-bold text-blue-800 mb-2">{activeTip.title}</h4>
                            <div className="w-12 h-1 bg-blue-600 rounded-full mb-4"></div>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm text-justify">
                            {activeTip.content}
                        </p>
                    </div>
                </div>
            </div>
        )}
      </main>
    </div>
  );
}
