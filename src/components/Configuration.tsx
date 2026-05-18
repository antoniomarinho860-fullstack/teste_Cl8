import React from 'react';
import { Settings as SettingsIcon, Database, Shield, Layout, Bell, Cloud, RefreshCw } from 'lucide-react';

export default function Configuration() {
  return (
    <div className="max-w-4xl space-y-8">
      <div className="pb-2">
        <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Configurações de Sistemas</h1>
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest opacity-70">Parametrização operacional e integrações Classe VIII.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <nav className="space-y-1">
            {['Geral', 'Banco de Dados', 'Notificações', 'Segurança', 'Aparência'].map((item) => (
              <button 
                key={item}
                className={`w-full text-left px-4 py-2.5 text-[10px] font-black uppercase tracking-widest rounded transition-all ${
                  item === 'Geral' ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="md:col-span-3 space-y-6">
          <section className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
             <div className="absolute right-0 top-0 p-4 opacity-5">
                <Database className="w-12 h-12" />
             </div>
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-50 text-blue-600 rounded">
                  <Database className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Integração Google Planilhas</h3>
             </div>
             <div className="space-y-4">
                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">ID IDENTIFICADOR DA PLANILHA (SPREADSHEET_ID)</label>
                  <input 
                    type="text" 
                    defaultValue="1-DlAY5kIDAITILpazZnhqf16HxN7gb90mwr45w_v07A"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded text-[10px] font-bold text-slate-700 outline-none focus:ring-1 focus:ring-blue-600 transition-all font-mono"
                  />
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter mt-2 mt-2 leading-tight">Vínculo mestre entre a aplicação e o repositório de dados estruturados.</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                   <button className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded hover:bg-slate-800 transition-all">
                     <RefreshCw className="w-3 h-3 inline mr-2" /> RE-SINCRONIZAR
                   </button>
                   <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-[10px] font-black uppercase tracking-widest rounded hover:bg-slate-50 transition-all">
                     VERIFICAR CONEXÃO
                   </button>
                </div>
             </div>
          </section>

          <section className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
             <div className="absolute right-0 top-0 p-4 opacity-5">
                <Shield className="w-12 h-12" />
             </div>
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-50 text-orange-600 rounded">
                  <Shield className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Controles de Alerta Logístico</h3>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2 italic">Limite de Validade Crítica</label>
                  <div className="flex items-center gap-3">
                    <input type="number" defaultValue={30} className="w-20 px-3 py-2 bg-slate-50 border border-slate-100 rounded text-xs font-black text-slate-900 focus:ring-1 focus:ring-orange-600 outline-none" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DIAS ÚTEIS</span>
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2 italic">Limite de Validade Preventiva</label>
                   <div className="flex items-center gap-3">
                    <input type="number" defaultValue={90} className="w-20 px-3 py-2 bg-slate-50 border border-slate-100 rounded text-xs font-black text-slate-900 focus:ring-1 focus:ring-blue-600 outline-none" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DIAS ÚTEIS</span>
                  </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
