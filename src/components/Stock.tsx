import React, { useState, useMemo } from 'react';
import { Database, Filter, Search, MapPin, Layers, Box } from 'lucide-react';
import { useStorage } from '../StorageContext';

export default function Stock({ globalSearchTerm = '' }: { globalSearchTerm?: string }) {
  const { materials } = useStorage();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchTerm = globalSearchTerm || localSearchTerm;

  const filteredItems = useMemo(() => {
    return materials.filter(item => 
      item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.lote && item.lote.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.localizacao && item.localizacao.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, materials]);

  const locationStats = useMemo(() => {
    const central = materials.filter(m => m.localizacao === 'Almoxarifado Central').length;
    const hospitalar = materials.filter(m => m.localizacao === 'Setor Hospitalar').length;
    const farmacia = materials.filter(m => m.localizacao === 'Farmácia').length;
    return { central, hospitalar, farmacia };
  }, [materials]);

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Posição Estratégica de Estoque</h1>
          <p className="text-slate-500 text-xs font-semibold">Consolidação de saldos, lotes e geolocalização física.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
             <MapPin className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Unidade Central</p>
            <p className="text-xl font-black text-slate-800 tracking-tight">{locationStats.central} <span className="text-[10px] text-slate-400 font-bold">ITENS</span></p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"></div>
          <div className="p-2.5 bg-orange-50 text-orange-600 rounded-lg border border-orange-100">
             <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Setor Hospitalar</p>
            <p className="text-xl font-black text-slate-800 tracking-tight">{locationStats.hospitalar} <span className="text-[10px] text-slate-400 font-bold">ITENS</span></p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
          <div className="p-2.5 bg-green-50 text-green-600 rounded-lg border border-green-100">
             <Box className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Farmácia</p>
            <p className="text-xl font-black text-slate-800 tracking-tight">{locationStats.farmacia} <span className="text-[10px] text-slate-400 font-bold">ITENS</span></p>
          </div>
        </div>
      </div>

       <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-2 border-b border-slate-100 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filtre por lote, localização ou material..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-md text-xs font-medium focus:ring-1 focus:ring-blue-500 outline-none transition-all text-slate-700"
              value={searchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
            />
          </div>
          <button className="px-4 py-2 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-md hover:bg-slate-200 transition-all flex items-center gap-2">
            <Filter className="w-3.5 h-3.5" /> FILTROS AVANÇADOS
          </button>
        </div>
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4 font-black">IDENTIFICADOR / LOTE</th>
                <th className="px-6 py-4 font-black">MATERIAL</th>
                <th className="px-6 py-4 font-black">ENDEREÇAMENTO FÍSICO</th>
                <th className="px-6 py-4 font-black text-center">SALDO DISPONÍVEL</th>
                <th className="px-6 py-4 font-black text-right">DATA DE VALIDADE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <Box className="w-12 h-12 text-slate-200" />
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Nenhum item em estoque</p>
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter max-w-[200px]">Realize um cadastro ou importação para visualizar a posição estratégica.</p>
                    </div>
                  </td>
                </tr>
              ) : filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-mono font-bold text-slate-500 text-[10px]">{item.lote || 'L-2026-X'}</td>
                  <td className="px-6 py-4">
                    <span className="font-black text-slate-800 uppercase leading-tight group-hover:text-blue-700 transition-colors">{item.nome}</span>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col">
                        <span className="font-bold text-slate-700 uppercase tracking-tighter">{item.localizacao}</span>
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">ALA {item.prateleira} • CX {item.caixa}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-black text-sm text-slate-900">{item.qtd}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-slate-600">{item.validade}</span>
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
