import React, { createContext, useContext, useState, useEffect } from 'react';
import { Material } from './types';
import { MOCK_MATERIALS } from './data/mockData';

interface StorageContextType {
  materials: Material[];
  addMaterial: (material: Material) => void;
  users: any[];
  addUser: (user: any) => void;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [materials, setMaterials] = useState<Material[]>(() => {
    const saved = localStorage.getItem('c8_materials');
    return saved ? JSON.parse(saved) : MOCK_MATERIALS;
  });

  const [users, setUsers] = useState<any[]>(() => {
    const saved = localStorage.getItem('c8_users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('c8_materials', JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem('c8_users', JSON.stringify(users));
  }, [users]);

  const addMaterial = (material: Material) => {
    setMaterials(prev => [material, ...prev]);
  };

  const addUser = (user: any) => {
    setUsers(prev => [user, ...prev]);
  };

  return (
    <StorageContext.Provider value={{ materials, addMaterial, users, addUser }}>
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
