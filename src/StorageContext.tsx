import React, { createContext, useContext, useState, useEffect } from 'react';
import { Material } from './types';
import { supabase, isSupabaseConfigured } from './lib/supabase';

interface StorageContextType {
  materials: Material[];
  addMaterial: (material: Material) => void;
  users: any[];
  addUser: (user: any) => void;
  isConnected: boolean;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [materials, setMaterials] = useState<Material[]>(() => {
    // Se o Supabase estiver configurado, começamos vazio até carregar
    if (isSupabaseConfigured) return [];
    
    // Fallback para LocalStorage se não houver Supabase
    const saved = localStorage.getItem('c8_materials');
    return saved ? JSON.parse(saved) : []; // Removido MOCK_MATERIALS por solicitação
  });

  const [users, setUsers] = useState<any[]>(() => {
    if (isSupabaseConfigured) return [];
    const saved = localStorage.getItem('c8_users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const fetchMaterials = async () => {
      if (!isSupabaseConfigured || !supabase) return;

      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .order('data_cadastro', { ascending: false });

      if (data && !error) {
        setMaterials(data);
      }
    };

    fetchMaterials();
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      localStorage.setItem('c8_materials', JSON.stringify(materials));
    }
  }, [materials]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      localStorage.setItem('c8_users', JSON.stringify(users));
    }
  }, [users]);

  const addMaterial = async (material: Material) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('materials')
        .insert([material]);
      
      if (!error) {
        setMaterials(prev => [material, ...prev]);
      } else {
        console.error('Erro ao salvar no Supabase:', error);
      }
    } else {
      setMaterials(prev => [material, ...prev]);
    }
  };

  const addUser = (user: any) => {
    setUsers(prev => [user, ...prev]);
  };

  return (
    <StorageContext.Provider value={{ materials, addMaterial, users, addUser, isConnected: isSupabaseConfigured }}>
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage() {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
}
