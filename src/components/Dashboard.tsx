import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Package, 
  Stethoscope, 
  Tablets, 
  Activity,
  History,
  CalendarDays,
  ShieldAlert,
  QrCode
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useStorage } from '../StorageContext';
import { MaterialStatus } from '../types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: number;
  color: string;
}

function StatCard({ title, value, icon: Icon, trend, color, accentColor }: StatCardProps & { accentColor?: string }) {
  return (
    <div className={cn(
      "bg-white p-4 rounded-lg shadow-sm border border-slate-200 transition-all hover:shadow-md group",
      accentColor ? `border-l-4 ${accentColor}` : ""
    )}>
      <div className="flex flex-col">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 group-hover:text-slate-700 transition-colors">{title}</p>
        <div className="flex items-end justify-between">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">{value}</h3>
          <div className={cn("p-1.5 rounded-md opacity-80 group-hover:opacity-100 transition-all", color)}>
            <Icon className="w-4 h-4" />
          </div>
        </div>
        {trend !== undefined && trend > 0 && (
          <div className={cn("text-[10px] mt-2 font-bold uppercase tracking-tighter", trend >= 0 ? "text-green-500" : "text-rose-600")}>
            {trend >= 0 ? `+${trend} Novos Hoje` : `${trend} Itens Hoje`}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { materials } = useStorage();
  const stats = useMemo(() => {
    const total = materials.reduce((acc, curr) => acc + curr.qtd, 0);
    const expired = materials.filter(m => m.status === MaterialStatus.VENCIDO).length;
    const alert30 = materials.filter(m => m.diasParaVencimento <= 30 && m.status !== MaterialStatus.VENCIDO).length;
    const quarantine = materials.filter(m => m.status === MaterialStatus.QUARENTENA).length;

    return { total, expired, alert30, quarantine };
  }, [materials]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between pb-2">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Dashboard Operacional</h1>
          <p className="text-slate-500 text-xs font-medium">Gestão em tempo real do Estoque Classe VIII.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            BASE SINCRONIZADA
          </span>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
            <Activity className="w-3 h-3" />
            Atualizar Base
          </button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total de Itens" 
          value={stats.total.toLocaleString()} 
          icon={Package} 
          trend={0} 
          color="bg-blue-50 text-blue-600" 
        />
        <StatCard 
          title="Itens Vencidos" 
          value={stats.expired} 
          icon={AlertTriangle} 
          color="bg-red-50 text-red-600"
          accentColor="border-l-red-500"
        />
        <StatCard 
          title="Vencendo (30d)" 
          value={stats.alert30} 
          icon={CalendarDays} 
          color="bg-orange-50 text-orange-600"
          accentColor="border-l-orange-400"
        />
        <StatCard 
          title="Em Quarentena" 
          value={stats.quarantine} 
          icon={ShieldAlert} 
          color="bg-purple-50 text-purple-600"
          accentColor="border-l-purple-500"
        />
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full min-h-[500px]">
        {/* Left: Movements Table */}
        <div className="xl:col-span-2 flex flex-col bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h4 className="font-bold text-slate-700 text-sm tracking-tight flex items-center gap-2">
              <History className="w-4 h-4 text-blue-600" />
              Relatório de Movimentação Recente
            </h4>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/20">
             <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <History className="w-6 h-6" />
             </div>
             <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Nenhuma movimentação registrada</p>
             <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter mt-1 max-w-[200px]">Os dados de fluxo aparecerão aqui após a primeira integração de saída ou entrada.</p>
          </div>
        </div>

        {/* Right: Alerts & QR */}
        <div className="flex flex-col gap-6">
          {/* Alerts */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 flex-1">
            <h4 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              Alertas Prioritários
            </h4>
            <div className="flex-1 flex flex-col items-center justify-center py-10 text-center opacity-40">
               <CheckCircle2 className="w-8 h-8 text-green-500 mb-3" />
               <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Conformidade Total</p>
               <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter mt-1">Nenhum alerta de validade crítico detectado na base.</p>
            </div>
            <button className="w-full mt-4 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-tighter cursor-not-allowed">Visualizar Relatório Completo →</button>
          </div>

          {/* QR Tracker */}
          <div className="bg-slate-900 rounded-lg p-5 flex flex-col justify-center items-center text-center shadow-xl shadow-slate-900/20">
            <div className="bg-white p-2 rounded mb-3">
              <div className="w-20 h-20 border-4 border-slate-900 flex items-center justify-center">
                <QrCode className="w-12 h-12 text-slate-900" />
              </div>
            </div>
            <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Rastreabilidade QR</p>
            <p className="text-white text-[10px] font-medium opacity-60 leading-tight mb-4">Aponte a câmera para registrar movimentação física</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-md font-bold text-xs flex items-center justify-center gap-2 hover:bg-blue-500 transition-all active:scale-95 shadow-lg shadow-blue-900/20">
               <QrCode className="w-4 h-4" /> Abrir Scanner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
