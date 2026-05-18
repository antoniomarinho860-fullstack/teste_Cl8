import React, { useState } from 'react';
import { Users as UsersIcon, UserPlus, Mail, Shield, UserCheck, MoreVertical, X, Save, Phone } from 'lucide-react';
import { useStorage } from '../StorageContext';

export default function Users() {
  const { users, addUser } = useStorage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    nome: '',
    email: '',
    fone: '',
    role: 'Operador de Estoque',
    status: 'Ativo'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const user = {
      ...newUser,
      id: Date.now().toString()
    };
    addUser(user);
    setIsModalOpen(false);
    setNewUser({
      nome: '',
      email: '',
      fone: '',
      role: 'Operador de Estoque',
      status: 'Ativo'
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Matriz de Controle & Acesso</h1>
          <p className="text-slate-500 text-xs font-semibold">Gerenciamento de credenciais e privilégios operacionais Classe VIII.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-black tracking-widest transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
        >
          <UserPlus className="w-3.5 h-3.5" />
          ADICIONAR OPERADOR
        </button>
      </div>

      {/* Modal Novo Operador */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Novo Credenciamento</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Nome Completo</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newUser.nome}
                    onChange={e => setNewUser({...newUser, nome: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">E-mail Institucional</label>
                  <input 
                    required
                    type="email" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newUser.email}
                    onChange={e => setNewUser({...newUser, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Telefone / RITEx</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newUser.fone}
                    onChange={e => setNewUser({...newUser, fone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Perfil de Acesso</label>
                  <select 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-800 focus:ring-1 focus:ring-blue-600 outline-none"
                    value={newUser.role}
                    onChange={e => setNewUser({...newUser, role: e.target.value})}
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Operador de Estoque">Operador de Estoque</option>
                    <option value="Auditor / Consulta">Auditor / Consulta</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-slate-100 text-slate-600 text-[10px] font-black rounded hover:bg-slate-200 transition-all uppercase tracking-widest"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-slate-900 text-white text-[10px] font-black rounded hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                  <Save className="w-3 h-3" />
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {users.length === 0 ? (
        <div className="bg-white p-20 rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200 mb-6 border border-slate-100">
            <UserPlus className="w-8 h-8 opacity-20" />
          </div>
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Nenhum Operador Credenciado</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-2 max-w-xs leading-relaxed">
            Adicione operadores para gerenciar movimentações, auditagens e registros de Classe VIII.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 transition-all duration-500 group-hover:h-full group-hover:opacity-5"></div>
              <div className="flex items-start justify-between mb-6">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white text-sm font-black shadow-lg shadow-slate-900/20">
                  {user.nome.substring(0, 2).toUpperCase()}
                </div>
                <button className="p-1.5 hover:bg-slate-50 rounded transition-colors text-slate-300 hover:text-slate-600">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-5">
                <div>
                  <h3 className="font-black text-slate-800 uppercase text-xs tracking-tight">{user.nome}</h3>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">
                    <Mail className="w-3 h-3 text-blue-500 opacity-60" /> {user.email}
                  </div>
                  {user.fone && (
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">
                      <Phone className="w-3 h-3 text-slate-400 opacity-60" /> {user.fone}
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between py-3 border-y border-slate-50">
                  <div className="flex items-center gap-2">
                     <Shield className="w-3.5 h-3.5 text-blue-600" />
                     <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{user.role}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                     <span className="text-[10px] font-black text-green-600 uppercase tracking-widest opacity-80">{user.status}</span>
                  </div>
                </div>
                <button className="w-full py-2 bg-slate-50 border border-slate-100 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2">
                  <UserCheck className="w-3 h-3" /> CONFIGURAR ACESSO
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
