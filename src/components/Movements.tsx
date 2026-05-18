import React, { useState, useMemo } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Calendar,
  Download,
  Filter,
  User,
  Hash
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MOCK_MOVEMENTS: any[] = [];

export default function Movements({ globalSearchTerm = '' }: { globalSearchTerm?: string }) {
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchTerm = globalSearchTerm || localSearchTerm;

  const filteredMovements = useMemo(() => {
    return MOCK_MOVEMENTS.filter(move => 
      move.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
      move.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      move.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      move.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Histórico de Movimentações</h1>
          <p className="text-slate-500 text-xs font-semibold">Rastreabilidade completa Classe VIII — Fluxo de entrada/saída.</p>
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
          <Download className="w-3 h-3" />
          EXPORTAR PDF/XLS
        </button>
      </div>

       {/* Filters */}
      <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por material, usuário ou SKU..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-md text-xs font-medium focus:ring-1 focus:ring-blue-500 outline-none transition-all text-slate-700"
            value={searchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-md border border-slate-100">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">Últimos 30 dias</span>
          </div>
          <button className="p-2 aspect-square bg-slate-100 rounded-md text-slate-500 hover:text-slate-900 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4 font-black">DATA / HORA</th>
                <th className="px-6 py-4 font-black">TIPO DE FLUXO</th>
                <th className="px-6 py-4 font-black">MATERIAL / IDENTIFICADOR</th>
                <th className="px-6 py-4 font-black text-center">QUANTIDADE</th>
                <th className="px-6 py-4 font-black text-center">VARIAÇÃO SALDO</th>
                <th className="px-6 py-4 font-black">OPERADOR</th>
                <th className="px-6 py-4 font-black text-right">ORIGEM / DESTINO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMovements.map((move) => (
                <tr key={move.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{move.data}</span>
                      <span className="text-[9px] text-slate-400 font-black">{move.hora}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "flex items-center gap-1 font-black text-[9px] uppercase px-2 py-0.5 rounded tracking-wider",
                      move.tipo.includes('Saída') || move.tipo.includes('negativo') 
                        ? "bg-red-100 text-red-700" 
                        : "bg-green-100 text-green-700"
                    )}>
                      {move.tipo.includes('Saída') || move.tipo.includes('negativo') ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownLeft className="w-2.5 h-2.5" />}
                      {move.tipo}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 uppercase leading-tight">{move.material}</span>
                      <span className="text-[9px] text-blue-600 font-black uppercase tracking-tighter opacity-70">{move.sku}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-black text-slate-900 text-sm">
                    {move.qtd}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-slate-400 font-bold">DE {move.saldoAnterior}</span>
                      <span className="font-black text-blue-700">PARA {move.saldoAtual}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 border border-slate-200">
                         {move.usuario.substring(0, 1)}
                       </div>
                       <span className="font-bold text-slate-700 uppercase tracking-tighter">{move.usuario}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-slate-600 uppercase tracking-tighter">{move.destino || move.origem || '-'}</span>
                      {move.guia !== '-' && (
                        <div className="flex items-center gap-1 text-[9px] text-blue-600 font-black bg-blue-50 px-1.5 rounded mt-1 border border-blue-100">
                          <Hash className="w-2 h-2" />
                          {move.guia}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
