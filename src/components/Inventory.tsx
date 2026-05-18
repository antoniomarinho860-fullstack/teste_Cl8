import React from 'react';
import { 
  ClipboardCheck, 
  Search, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';

const MOCK_INVENTARIOS: any[] = [];

export default function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Inventário & Auditoria</h1>
          <p className="text-slate-500 text-xs font-semibold">Sincronização física total do estoque Classe VIII.</p>
        </div>
        <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2">
          <Play className="w-3 h-3" />
          INICIAR CONFERÊNCIA
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {MOCK_INVENTARIOS.length === 0 ? (
            <div className="bg-white p-12 rounded-lg border border-slate-200 border-dashed flex flex-col items-center justify-center text-center">
              <ClipboardCheck className="w-12 h-12 text-slate-200 mb-4" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Nenhum Registro de Conferência</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-2 max-w-xs">
                Inicie uma nova conferência física para sincronizar os saldos e gerar relatórios de divergência.
              </p>
            </div>
          ) : MOCK_INVENTARIOS.map((inv) => (
            <div key={inv.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-blue-500 transition-all group relative overflow-hidden">
              <div className={cn("absolute left-0 top-0 bottom-0 w-1", inv.status === 'Finalizado' ? 'bg-emerald-500' : 'bg-blue-500')}></div>
              <div className="flex flex-wrap items-center justify-between gap-4 pl-2">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-slate-50 rounded-lg text-slate-400 group-hover:text-blue-500 transition-colors border border-slate-100">
                    <ClipboardCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 uppercase text-sm tracking-tight">{inv.titulo}</h3>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{inv.data} • {inv.responsavel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Situação</p>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider",
                      inv.status === 'Finalizado' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                    )}>
                      {inv.status}
                    </span>
                  </div>
                  <div className="w-24">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Avanço</span>
                      <span className="text-[10px] font-black text-slate-800 tracking-tighter">{inv.progresso}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${inv.progresso}%` }}></div>
                    </div>
                  </div>
                  <button className="p-2 bg-slate-50 border border-slate-100 rounded-lg hover:bg-blue-600 hover:text-white text-slate-400 transition-all shadow-sm">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {inv.divergencias > 0 && (
                <div className="mt-4 p-2 bg-red-50 border border-red-100 rounded-md flex items-center gap-2 text-red-700 text-[11px] font-bold">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  DETECTADO {inv.divergencias} DIVERGÊNCIAS NO ESTOQUE FÍSICO.
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-5 rounded-lg shadow-xl shadow-blue-900/10">
            <h4 className="font-black uppercase tracking-widest text-xs mb-4 text-blue-400">Resumo de Precisão</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[11px] font-bold uppercase tracking-tight">Conferidos</span>
                <span className="font-black text-sm">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[11px] font-bold uppercase tracking-tight">Conformidade</span>
                <span className="font-black text-sm text-green-400">100%</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                <span className="text-slate-400 text-[11px] font-bold uppercase tracking-tight">Próxima Audit.</span>
                <span className="font-black text-sm">-</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
            <h4 className="font-black uppercase tracking-widest text-xs mb-4 text-slate-800">Diretrizes</h4>
            <ul className="space-y-3">
              <li className="flex gap-2 text-[11px] font-medium text-slate-500">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1 shrink-0"></div>
                Utilize o leitor QR para validação instantânea.
              </li>
              <li className="flex gap-2 text-[11px] font-medium text-slate-500">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1 shrink-0"></div>
                Divergências {'>'} 10 un. geram bloqueio automático.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
