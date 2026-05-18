import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  FileType,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  ArrowLeft,
  Search,
  ExternalLink
} from 'lucide-react';

const reportsList = [
  { group: 'Estoque', items: [
    { name: 'Relatório Geral de Estoque', icon: FileSpreadsheet, description: 'Listagem completa de todos os itens e saldos.' },
    { name: 'Estoque Mínimo / Reposição', icon: AlertTriangle, description: 'Itens com estoque abaixo do critério de segurança.' },
    { name: 'Validade Crítica (Próximos 90 dias)', icon: TrendingDown, description: 'Lista de materiais próximos ao vencimento.' },
  ]},
  { group: 'Movimentações', items: [
    { name: 'Consumo por Setor', icon: BarChart3, description: 'Análise de saídas por unidade solicitante.' },
    { name: 'Entradas por Período', icon: TrendingUp, description: 'Histórico de recebimentos e importações.' },
    { name: 'Auditoria de Ações de Usuário', icon: FileText, description: 'Log completo de alterações e acessos.' },
  ]},
  { group: 'Documentação', items: [
    { name: 'Listagem de Guias Emitidas', icon: FileType, description: 'Resumo de todos os comprovantes de saída.' },
    { name: 'Fichas de Prateleira (QR Codes)', icon: Download, description: 'Gerar PDF com todas as etiquetas para impressão.' },
  ]}
];

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  if (selectedReport) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSelectedReport(null)}
              className="p-1.5 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight uppercase">{selectedReport}</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Diretório de Dados Analíticos • Sincronizado</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded flex items-center gap-2">
            <Download className="w-3 h-3" /> EXPORTAR PDF/XLSX
          </button>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden min-h-[400px] flex flex-col items-center justify-center text-center p-12">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100">
            <Search className="w-8 h-8 opacity-40 animate-pulse" />
          </div>
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Processando Diretório de Dados</h3>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter max-w-xs mt-3 leading-relaxed">
            O subsistema está compilando os registros mestres para gerar a visualização dinâmica de "{selectedReport}".
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white" />
              ))}
            </div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Aguardando Resposta do Banco...</span>
          </div>
          
          <button 
            onClick={() => setSelectedReport(null)}
            className="mt-12 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline flex items-center gap-2"
          >
            CANCELAR COMPILAÇÃO
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="pb-2">
        <h1 className="text-xl font-black text-slate-900 tracking-tight">Centro de Inteligência & Relatórios</h1>
        <p className="text-slate-500 text-xs font-semibold">Gere documentação oficial e fluxos analíticos Classe VIII.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reportsList.map((group) => (
          <div key={group.group} className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1 border-l-2 border-slate-200 ml-1 pl-3">{group.group}</h3>
            <div className="space-y-3">
              {group.items.map((report) => (
                <button 
                  key={report.name} 
                  onClick={() => setSelectedReport(report.name)}
                  className="w-full text-left bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-blue-600 hover:shadow-lg hover:shadow-blue-900/5 transition-all group relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-slate-50 rounded-lg text-slate-400 group-hover:text-blue-600 transition-colors border border-slate-100">
                      <report.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 uppercase text-[11px] tracking-tight group-hover:text-blue-700 transition-colors">{report.name}</p>
                      <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-tighter leading-tight opacity-80">{report.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
