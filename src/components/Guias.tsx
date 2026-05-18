import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  MoreVertical, 
  Eye, 
  Printer, 
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Hash
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MOCK_GUIAS: any[] = [];

const statusStyles: Record<string, string> = {
  'Aberta': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Em trânsito': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'Entregue': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  'Cancelada': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
};

const statusIcons: Record<string, React.ElementType> = {
  'Aberta': Clock,
  'Em trânsito': Truck,
  'Entregue': CheckCircle2,
  'Cancelada': XCircle,
};

export default function Guias({ globalSearchTerm = '' }: { globalSearchTerm?: string }) {
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchTerm = globalSearchTerm || localSearchTerm;

  const filteredGuias = useMemo(() => {
    return MOCK_GUIAS.filter(guia => 
      guia.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guia.unidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guia.setor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guia.destino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guia.responsavel.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="space-y-6 text-[11px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Gestão de Guias de Saída</h1>
          <p className="text-slate-500 text-xs font-semibold">Controle de remessas e transferências externas Classe VIII.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-blue-900/10 flex items-center gap-2">
          <Plus className="w-3 h-3" />
          EMITIR NOVA GUIA
        </button>
      </div>

       {/* Filters */}
      <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por número da guia, unidade ou destino..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-md text-[11px] font-medium focus:ring-1 focus:ring-blue-500 outline-none transition-all text-slate-700"
            value={searchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <select className="px-4 py-2 bg-slate-50 border-none rounded-md text-[10px] font-black text-slate-600 focus:ring-1 focus:ring-blue-500 outline-none transition-all uppercase tracking-tighter">
            <option>FILTRAR STATUS</option>
            <option>Aberta</option>
            <option>Em trânsito</option>
            <option>Entregue</option>
            <option>Cancelada</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuias.map((guia) => {
          const StatusIcon = statusIcons[guia.status];
          return (
            <div key={guia.id} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all group relative">
              <div className={cn("absolute top-0 left-0 right-0 h-1", 
                guia.status === 'Entregue' ? 'bg-green-500' : 
                guia.status === 'Aberta' ? 'bg-blue-500' :
                guia.status === 'Cancelada' ? 'bg-red-500' :
                'bg-orange-400'
              )}></div>
              <div className="p-4 border-b border-slate-50">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-50 rounded-lg text-slate-400 border border-slate-100 group-hover:text-blue-600 transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                        <Hash className="w-3 h-3 text-slate-400" /> {guia.numero}
                      </h3>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest leading-none mt-1">{guia.data} • {guia.hora}</p>
                    </div>
                  </div>
                  <button className="p-1.5 hover:bg-slate-50 rounded transition-colors text-slate-300 hover:text-slate-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Unidade/Setor</label>
                    <p className="text-[10px] font-black text-slate-800 uppercase leading-tight">{guia.unidade}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tight">{guia.setor}</p>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Destino Final</label>
                    <p className="text-[10px] font-black text-blue-700 uppercase leading-tight truncate">{guia.destino}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between py-2 border-y border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Skus:</span>
                    <span className="text-[11px] font-black text-slate-800">{guia.itens}</span>
                  </div>
                  <div className={cn("flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest", statusStyles[guia.status])}>
                    <StatusIcon className="w-2.5 h-2.5" />
                    {guia.status}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                   <button className="flex-1 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white text-[10px] font-black uppercase tracking-widest rounded transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2">
                     <Eye className="w-3 h-3" /> VER GUIA
                   </button>
                   <button className="p-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded transition-all shadow-sm">
                     <Printer className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
