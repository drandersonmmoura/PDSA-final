
import React from 'react';
import { PDSAData } from '../types';
import { CheckCircle, Activity, BarChart2, FileText, LayoutList, FolderGit2 } from 'lucide-react';

interface ReportProps {
  data: PDSAData;
}

export const Report: React.FC<ReportProps> = ({ data }) => {
  return (
    <div className="bg-white p-8 pt-10 max-w-4xl mx-auto print:p-0">
      <div className="border-b-2 border-blue-600 pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Relatório do Projeto de Melhoria</h1>
          <p className="text-blue-600 font-medium mt-1">@IALLMED - Guia PDSA</p>
        </div>
        <div className="text-right text-sm text-slate-500">
          <p>Gerado em: {new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">

        {/* PROJECT IDENTIFICATION */}
        <div className="bg-white p-6 rounded-lg border-2 border-slate-100 print:border-slate-200">
            <div className="flex items-center gap-2 mb-4">
                <FolderGit2 className="w-5 h-5 text-slate-700" />
                <h2 className="text-lg font-bold text-slate-800">Dados do Projeto</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Título do Projeto</span>
                    <p className="text-slate-800 font-medium text-lg">{data.projectTitle || 'Sem título'}</p>
                </div>
                 <div className="border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Setor / Departamento</span>
                    <p className="text-slate-800 font-medium">{data.department || '-'}</p>
                </div>
                 <div className="border-b border-slate-100 pb-2 md:border-none">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Responsável (Líder)</span>
                    <p className="text-slate-800 font-medium">{data.responsible || '-'}</p>
                </div>
                 <div className="pb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Patrocinador</span>
                    <p className="text-slate-800 font-medium">{data.sponsor || '-'}</p>
                </div>
            </div>
        </div>
        
        {/* FUNDAMENTALS */}
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 print:border-slate-300 print:bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
             <LayoutList className="w-5 h-5 text-slate-700" />
             <h2 className="text-lg font-bold text-slate-800">Fase 1: Estruturando a Mudança (Questões Fundamentais)</h2>
          </div>
          <div className="space-y-4">
            <div>
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">1. O que queremos melhorar? (Objetivo)</h4>
               <p className="text-slate-800 font-medium border-l-4 border-blue-500 pl-3">{data.fundamentalQuestion1}</p>
            </div>
            <div>
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">2. Como saberemos que é uma melhoria? (Métricas)</h4>
               <p className="text-slate-800 border-l-4 border-blue-500 pl-3">{data.fundamentalQuestion2}</p>
            </div>
            <div>
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">3. Quais mudanças podemos fazer? (Estratégias)</h4>
               <p className="text-slate-800 border-l-4 border-blue-500 pl-3">{data.fundamentalQuestion3}</p>
            </div>
          </div>
        </div>

        {/* PLAN */}
        <section className="print:break-inside-avoid">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-100 rounded-full print:bg-transparent print:p-0">
               <FileText className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold text-blue-900 border-b border-blue-200 flex-grow pb-1">1. Planejamento (Plan)</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 pl-4 md:pl-10">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Objetivo do Ciclo (Teste)</h4>
              <p className="text-slate-800">{data.cycleObjective}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Hipóteses e Predições</h4>
                  <p className="text-slate-700 bg-white border-l-4 border-yellow-400 pl-3 py-1 italic">"{data.predictions}"</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Plano de Coleta de Dados</h4>
                  <p className="text-slate-700 whitespace-pre-wrap">{data.dataCollectionPlan}</p>
                </div>
            </div>
          </div>
        </section>

        {/* DO */}
        <section className="print:break-inside-avoid">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-100 rounded-full print:bg-transparent print:p-0">
               <Activity className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold text-blue-900 border-b border-blue-200 flex-grow pb-1">2. Execução (Do)</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 pl-4 md:pl-10">
             <div className="flex gap-4 text-sm text-slate-500 mb-2">
                <span>Início: {data.startDate}</span>
                {data.endDate && <span>Fim: {data.endDate}</span>}
             </div>
             <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Execução e Coleta</h4>
                <p className="text-slate-700 whitespace-pre-wrap">{data.executionDetails}</p>
             </div>
             <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Observações (O que saiu errado?)</h4>
                <p className="text-slate-700 whitespace-pre-wrap">{data.observations}</p>
             </div>
          </div>
        </section>

        {/* STUDY */}
        <section className="print:break-inside-avoid">
           <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-100 rounded-full print:bg-transparent print:p-0">
               <BarChart2 className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold text-blue-900 border-b border-blue-200 flex-grow pb-1">3. Estudo (Study)</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 pl-4 md:pl-10">
             <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Análise de Dados</h4>
                <p className="text-slate-700">{data.dataAnalysis}</p>
             </div>
             <div className="bg-blue-50 p-4 rounded border border-blue-100 print:bg-white print:border-slate-200">
                <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Comparação: Resultado vs. Predição</h4>
                <p className="text-slate-800 italic">"{data.comparison}"</p>
             </div>
             <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Resumo do Conhecimento</h4>
                <p className="text-slate-700 whitespace-pre-wrap">{data.knowledgeSummary}</p>
             </div>
          </div>
        </section>

        {/* ACT */}
        <section className="print:break-inside-avoid">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-100 rounded-full print:bg-transparent print:p-0">
               <CheckCircle className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold text-blue-900 border-b border-blue-200 flex-grow pb-1">4. Ação (Act)</h3>
          </div>
          <div className="pl-4 md:pl-10">
             <div className="flex items-center gap-3 mb-4">
                <span className="font-semibold text-slate-700">Decisão:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold border ${
                    data.nextSteps === 'adopt' ? 'bg-green-100 text-green-700 border-green-200' :
                    data.nextSteps === 'adapt' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                    'bg-red-100 text-red-700 border-red-200'
                }`}>
                    {data.nextSteps === 'adopt' ? 'Adotar (Implementar em Escala)' : 
                     data.nextSteps === 'adapt' ? 'Adaptar (Ajustar e Rodar Novo Ciclo)' : 'Abandonar (Descartar Mudança)'}
                </span>
             </div>
             <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Próximos Passos / Objetivo do Próximo Ciclo</h4>
                <p className="text-slate-700 whitespace-pre-wrap">{data.nextCycleObjective}</p>
             </div>
          </div>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-200 flex justify-end text-xs text-slate-400 print:flex">
         <p>Assinatura do Responsável: __________________________________</p>
      </div>
    </div>
  );
};
