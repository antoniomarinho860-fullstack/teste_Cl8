import React, { useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { StorageProvider } from './StorageContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Materials from './components/Materials';
import QRScanner from './components/QRScanner';
import Movements from './components/Movements';
import Guias from './components/Guias';
import Inventory from './components/Inventory';
import Quarantine from './components/Quarantine';
import Reports from './components/Reports';
import Users from './components/Users';
import Configuration from './components/Configuration';
import Stock from './components/Stock';
import Login from './components/Login';

import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isAuthenticated) {
    return (
      <ThemeProvider>
        <Login onLogin={() => setIsAuthenticated(true)} />
      </ThemeProvider>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'materiais':
        return <Materials globalSearchTerm={searchTerm} />;
      case 'estoque':
        return <Stock globalSearchTerm={searchTerm} />;
      case 'qrcode':
        return <QRScanner />;
      case 'guias':
        return <Guias globalSearchTerm={searchTerm} />;
      case 'movimentacoes':
        return <Movements globalSearchTerm={searchTerm} />;
      case 'inventario':
        return <Inventory />;
      case 'quarentena':
        return <Quarantine />;
      case 'relatorios':
        return <Reports />;
      case 'usuarios':
        return <Users />;
      case 'configuracoes':
        return <Configuration />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-300">
            <h2 className="text-xl font-black uppercase tracking-widest mb-2">Módulo em Integração</h2>
            <p className="text-[10px] font-bold uppercase tracking-tighter">O subsistema operacional "{activeTab}" está sendo sincronizado.</p>
          </div>
        );
    }
  };

  return (
    <ThemeProvider>
      <StorageProvider>
        <Layout 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </Layout>
      </StorageProvider>
    </ThemeProvider>
  );
}
