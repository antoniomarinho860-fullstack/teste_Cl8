import React, { useState } from 'react';
import { Lock, Mail, Shield, LayoutDashboard, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: (role: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login
    setTimeout(() => {
      onLogin('Administrador');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Structural background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-slate-900 rounded-lg flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-slate-900/20">
            <LayoutDashboard className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">SGE Classe VIII</h1>
          <p className="text-slate-400 mt-1 text-xs font-black uppercase tracking-widest opacity-80">Gestão e Logística Hospitalar</p>
        </div>

        <div className="bg-white p-10 rounded-lg border border-slate-200 shadow-xl shadow-slate-200/40">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Credencial Corporativa</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="email" 
                    required
                    placeholder="E-MAIL" 
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-md outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all text-xs font-bold uppercase tracking-tight"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Chave de Acesso</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-md outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all text-xs font-bold tracking-tight"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input type="checkbox" className="peer w-3.5 h-3.5 appearance-none border border-slate-300 rounded checked:bg-slate-900 checked:border-slate-900 transition-all" />
                  <div className="absolute opacity-0 peer-checked:opacity-100 pointer-events-none text-white left-[2px] top-[2px]">
                    <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/></svg>
                  </div>
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-900">Manter Sessão</span>
              </label>
              <button type="button" className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Recuperar Acesso</button>
            </div>

            <button 
              disabled={loading}
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-md shadow-lg shadow-slate-900/10 transition-all flex items-center justify-center gap-2 group text-xs uppercase tracking-widest"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  AUTENTICAR NO SISTEMA
                  <Shield className="w-4 h-4 transition-transform group-hover:scale-110" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
             <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">SESSÃO CRIPTOGRAFADA • MONITORE SEUS ACESSOS</p>
          </div>
        </div>
      </div>

      <footer className="mt-12 text-center text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] opacity-40">
        &copy; 2026 Tecnologia Logística • v2.4.0
      </footer>
    </div>
  );
}
