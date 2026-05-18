import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Database, 
  QrCode, 
  FileText, 
  History, 
  ClipboardCheck, 
  ShieldAlert, 
  BarChart3, 
  Users, 
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
  Bell,
  Search as SearchIcon
} from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick: () => void;
  collapsed?: boolean;
  key?: React.Key;
}

function SidebarItem({ icon: Icon, label, active, onClick, collapsed }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center w-full p-3 rounded-lg transition-all duration-200 group relative text-sm",
        active 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      )}
    >
      <Icon className={cn("w-5 h-5", collapsed ? "mx-auto" : "mr-3", active ? "opacity-100" : "opacity-70 group-hover:opacity-100")} />
      {!collapsed && <span className="font-medium tracking-wide">{label}</span>}
      {collapsed && (
        <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-[10px] uppercase font-bold tracking-widest rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </button>
  );
}

export default function Layout({ children, activeTab, setActiveTab, searchTerm, setSearchTerm }: { 
  children: React.ReactNode; 
  activeTab: string; 
  setActiveTab: (tab: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'materiais', label: 'Materiais', icon: Package },
    { id: 'estoque', label: 'Estoque', icon: Database },
    { id: 'qrcode', label: 'Ler QR Code', icon: QrCode },
    { id: 'guias', label: 'Guias', icon: FileText },
    { id: 'movimentacoes', label: 'Movimentações', icon: History },
    { id: 'inventario', label: 'Inventário', icon: ClipboardCheck },
    { id: 'quarentena', label: 'Quarentena', icon: ShieldAlert },
    { id: 'relatorios', label: 'Relatórios', icon: BarChart3 },
    { id: 'usuarios', label: 'Usuários', icon: Users },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={cn(
        "hidden md:flex flex-col bg-slate-900 flex-shrink-0 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}>
        <div className="p-6 border-b border-slate-800">
          {!collapsed ? (
            <div className="flex flex-col">
              <h1 className="text-white font-bold text-lg leading-tight uppercase tracking-wider">
                SGE <span className="text-blue-400">Classe VIII</span>
              </h1>
              <p className="text-slate-400 text-[10px] mt-1 font-medium tracking-tight">2º B Sup - Gestão Hospitalar</p>
            </div>
          ) : (
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shrink-0 mx-auto">
              <LayoutDashboard className="text-white w-5 h-5" />
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map(item => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950">
          {!collapsed ? (
            <div className="flex items-center text-xs">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold mr-3">AM</div>
              <div className="overflow-hidden">
                <p className="text-white font-medium truncate">Cap. Antônio Marinho</p>
                <p className="text-slate-500 truncate">Administrador</p>
              </div>
              <button className="ml-auto text-slate-500 hover:text-white p-1">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button className="w-full flex justify-center text-slate-500 hover:text-white">
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setCollapsed(!collapsed)} className="hidden md:flex p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4 md:hidden">
              <button onClick={() => setMobileOpen(true)} className="p-2 text-slate-500">
                <Menu className="w-6 h-6" />
              </button>
            </div>
            <div className="flex items-center text-sm">
              <span className="text-slate-400 mr-2">Módulos /</span>
              <h2 className="font-semibold text-slate-700 capitalize">
                {menuItems.find(i => i.id === activeTab)?.label || 'Sistema'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-1.5 border border-slate-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
              <SearchIcon className="mr-2 text-slate-400 w-3.5 h-3.5" />
              <input 
                type="text" 
                placeholder="NEE, SKU ou Material..." 
                className="bg-transparent text-xs focus:outline-none w-48 text-slate-700 dark:text-slate-200 font-medium" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              <button className="p-2 rounded-full hover:bg-slate-100 text-slate-400 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
            </div>
            
            <button className="hidden sm:flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-700 shadow-lg shadow-green-900/10 transition-all active:scale-95">
              <span>➕</span> Novo Cadastro
            </button>
          </div>
        </header>

        {/* Page Area */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
          
          {/* Status Bar */}
          <footer className="mt-8 h-8 flex items-center justify-between text-[10px] font-medium border-t border-slate-200 pt-8 opacity-70">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2 h-2 rounded-full bg-green-500"></span> Sistema Online</span>
              <span className="text-slate-400">Banco de Dados: 2º B Sup - Google Sheets API</span>
            </div>
            <div className="text-slate-400">
              SGE CL8 v2.4.0 • 2026 Brasil
            </div>
          </footer>
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)}></div>
          <aside className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 shadow-xl flex flex-col">
            <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
               <span className="font-bold text-slate-900 dark:text-white">Menu Principal</span>
               <button onClick={() => setMobileOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
               {menuItems.map(item => (
                <SidebarItem
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  active={activeTab === item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileOpen(false);
                  }}
                />
              ))}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
