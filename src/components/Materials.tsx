import React, { useState, useMemo, useRef } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Upload, 
  MoreVertical, 
  Eye, 
  Edit2, 
  QrCode,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X,
  Save
} from 'lucide-react';
import { useStorage } from '../StorageContext';
import { MaterialStatus, MaterialType, Material } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusColors: Record<MaterialStatus, string> = {
  [MaterialStatus.DISPONIVEL]: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  [MaterialStatus.ESGOTADO]: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
  [MaterialStatus.BLOQUEADO]: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  [MaterialStatus.QUARENTENA]: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  [MaterialStatus.VENCIDO]: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  [MaterialStatus.TRANSITO]: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  [MaterialStatus.PENDENTE]: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  [MaterialStatus.RESERVADO]: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  [MaterialStatus.BAIXADO]: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
  [MaterialStatus.DEVOLVIDO]: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  [MaterialStatus.RECOLHIDO]: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  [MaterialStatus.AGUARDANDO]: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
};

export default function Materials({ globalSearchTerm = '' }: { globalSearchTerm?: string }) {
  const { materials, addMaterial } = useStorage();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchTerm = globalSearchTerm || localSearchTerm;
  const [filterType, setFilterType] = useState<string>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newItem, setNewItem] = useState<Partial<Material>>({
    tipo: MaterialType.HOSPITALAR,
    status: MaterialStatus.DISPONIVEL,
    unidade: 'unidade',
    qtd: 0,
    validade: '',
    nome: '',
    nee: '',
    sku: ''
  });

  const filteredItems = useMemo(() => {
    return materials.filter(item => {
      const matchesSearch = 
        item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nee.includes(searchTerm) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = filterType === 'todos' || item.tipo === filterType;
      
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType, materials]);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`Simulando importação do arquivo: ${file.name}\nEm ambiente real, este arquivo seria processado via server-side.`);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `${newItem.nee}-${newItem.tipo}-${Date.now()}`;
    const material: Material = {
      ...newItem as Material,
      id,
      dataCadastro: new Date().toISOString().split('T')[0],
      ultimaMovimentacao: new Date().toISOString().split('T')[0],
      diasParaVencimento: 365, // Mock value
      categoria: 'Geral'
    };
    
    addMaterial(material);
    setIsModalOpen(false);
    setNewItem({
      tipo: MaterialType.HOSPITALAR,
      status: MaterialStatus.DISPONIVEL,
      unidade: 'unidade',
      qtd: 0,
      validade: '',
      nome: '',
      nee: '',
      sku: ''
    });
  };

  return (
    <div className="space-y-6">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".xlsx,.xls,.csv" 
        onChange={handleFileChange}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Materiais & Medicamentos</h1>
          <p className="text-slate-500 text-xs font-semibold">Base de dados centralizado — Gerenciamento Classe VIII.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={handleImportClick}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <Upload className="w-3 h-3" />
            IMPORTAR XLS
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-blue-900/10 flex items-center gap-2"
          >
            <Plus className="w-3 h-3" />
            NOVO CADASTRO
          </button>
        </div>
      </div>

      {/* Modal Novo Cadastro */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Novo Registro Classe VIII</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Nome do Material / Medicamento</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.nome}
                    onChange={e => setNewItem({...newItem, nome: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">NEE (Identificador)</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.nee}
                    onChange={e => setNewItem({...newItem, nee: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">SKU Operacional</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.sku}
                    onChange={e => setNewItem({...newItem, sku: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Tipo</label>
                  <select 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.tipo}
                    onChange={e => setNewItem({...newItem, tipo: e.target.value as MaterialType})}
                  >
                    <option value={MaterialType.HOSPITALAR}>HOSPITALAR</option>
                    <option value={MaterialType.FARMACEUTICO}>FARMACOLÓGICO</option>
                    <option value={MaterialType.ODONTOLOGICO}>ODONTOLÓGICO</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Quantidade Inicial</label>
                  <input 
                    type="number" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.qtd}
                    onChange={e => setNewItem({...newItem, qtd: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Validade</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newItem.validade}
                    onChange={e => setNewItem({...newItem, validade: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Unidade</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    placeholder="Ex: Frasco, Cx..."
                    value={newItem.unidade}
                    onChange={e => setNewItem({...newItem, unidade: e.target.value})}
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-200 transition-all uppercase tracking-widest"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                  <Save className="w-3 h-3" />
                  Salvar Registro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filters Bar */}
      <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por NEE, Nome ou SKU..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-md text-xs font-medium focus:ring-1 focus:ring-blue-500 outline-none transition-all text-slate-700"
            value={searchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <select 
            className="px-4 py-2 bg-slate-50 border-none rounded-md text-xs font-bold text-slate-600 focus:ring-1 focus:ring-blue-500 outline-none transition-all uppercase tracking-tighter"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="todos">FILTRAR TUDO</option>
            <option value={MaterialType.HOSPITALAR}>HOSPITALAR</option>
            <option value={MaterialType.FARMACEUTICO}>FARMACOLÓGICO</option>
            <option value={MaterialType.ODONTOLOGICO}>ODONTOLÓGICO</option>
          </select>
          <button className="p-2 aspect-square bg-slate-100 rounded-md text-slate-500 hover:text-slate-900 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Materials Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4 font-black">NEE / SKU</th>
                <th className="px-6 py-4 font-black">Material / Medicamento</th>
                <th className="px-6 py-4 font-black text-center">CATEGORIA</th>
                <th className="px-6 py-4 font-black text-center">ESTOQUE</th>
                <th className="px-6 py-4 font-black">VALIDADE</th>
                <th className="px-6 py-4 font-black">STATUS</th>
                <th className="px-6 py-4 font-black text-right">AÇÕES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-mono font-bold text-slate-500">{item.nee}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 uppercase leading-tight">{item.nome}</span>
                      <span className="text-[10px] text-blue-600 font-bold uppercase tracking-tighter opacity-80">{item.tipo} • {item.unidade}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-slate-500 uppercase tracking-tighter">{item.categoria}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "font-black text-sm",
                      item.qtd === 0 ? "text-red-500" : "text-slate-800"
                    )}>{item.qtd}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                       <span className="font-bold text-slate-700">{item.validade}</span>
                       <span className={cn(
                         "text-[9px] font-black uppercase",
                         item.diasParaVencimento < 30 ? "text-red-600" :
                         item.diasParaVencimento < 90 ? "text-orange-600" :
                         "text-green-600"
                       )}>
                         {item.diasParaVencimento === 26686 ? 'VIGENTE' : `Expira em ${item.diasParaVencimento}d`}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider", statusColors[item.status])}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100">
                      <button className="p-1.5 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded border border-transparent hover:border-blue-100 transition-all shadow-sm">
                        <QrCode className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded border border-transparent transition-all shadow-sm">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded border border-transparent transition-all shadow-sm">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <AlertCircle className="w-12 h-12 opacity-20" />
                      <p>Nenhum material encontrado para os filtros selecionados.</p>
                      <button onClick={() => {setLocalSearchTerm(''); setFilterType('todos');}} className="text-blue-600 text-sm font-bold hover:underline">LIMPAR FILTROS</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-slate-500">Mostrando 1 a {filteredItems.length} de {filteredItems.length} registros</p>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-400 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 transition-colors dark:text-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
