import React from 'react';
import { ShieldAlert, Info, Lock, CheckCircle, Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { MOCK_MATERIALS } from '../data/mockData';
import { MaterialStatus } from '../types';

export default function Quarantine() {
  const items = MOCK_MATERIALS.filter(i => i.status === MaterialStatus.QUARENTENA || i.status === MaterialStatus.BLOQUEADO);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Quarentena & Controle de Qualidade</h1>
          <p className="text-slate-500 text-xs font-semibold">Gestão de itens retidos para validação técnica ou documental.</p>
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-4">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-black uppercase tracking-widest text-xs mb-1">Informativo Restrito:</p>
          <p className="text-[11px] font-bold leading-relaxed">Materiais em quarentena NÃO são computados no saldo operacional. A liberação exige autenticação de supervisor e registro de parecer técnico.</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        {items.length > 0 ? (
          <table className="w-full text-left text-[11px] border-collapse">
             <thead className="bg-slate-50 text-slate-500 font-black uppercase tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-black">MATERIAL SOB RESTRIÇÃO</th>
                <th className="px-6 py-4 font-black">CLASSIFICAÇÃO</th>
                <th className="px-6 py-4 font-black">JUSTIFICATIVA DE RETENÇÃO</th>
                <th className="px-6 py-4 font-black text-right">AÇÕES DE LIBERAÇÃO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-slate-50 rounded border border-slate-100 flex items-center justify-center text-slate-400">
                         <Lock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-black text-slate-800 uppercase tracking-tight leading-tight">{item.nome}</p>
                        <p className="text-[9px] text-blue-600 font-black uppercase tracking-widest">SKU: {item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <span className={cn(
                       "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest whitespace-nowrap",
                       item.status === MaterialStatus.QUARENTENA ? 'bg-purple-100 text-purple-700' : 'bg-red-100 text-red-700'
                     )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <p className="text-slate-500 font-bold uppercase tracking-tighter">
                       {item.status === MaterialStatus.QUARENTENA ? 'Aguardando conferência de lote' : 'Divergência técnica no recebimento'}
                     </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <button className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-lg shadow-slate-900/10 transition-all flex items-center gap-2 ml-auto">
                       <CheckCircle className="w-3 h-3" /> LIBERAR LOTE
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-20 flex flex-col items-center justify-center text-center">
             <ShieldAlert className="w-12 h-12 text-slate-100 mb-6" />
             <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">Nenhuma Restrição Ativa</h3>
             <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter max-w-sm mt-3">Todos os ativos Classe VIII encontram-se em conformidade ou estão com estoque zerado no momento.</p>
          </div>
        )}
      </div>
    </div>
  );
}
