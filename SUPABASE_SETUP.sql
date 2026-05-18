-- SQL Otimizado para Supabase (Sistema de Estoque Classe VIII)
-- Use este script no SQL Editor do Supabase

-- 1. Materiais e Medicamentos
CREATE TABLE IF NOT EXISTS materials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nee TEXT NOT NULL UNIQUE,
  sku TEXT,
  nome TEXT NOT NULL,
  tipo TEXT CHECK (tipo IN ('hospitalar', 'farmaceutico', 'odontologico')),
  categoria TEXT DEFAULT 'Geral',
  unidade TEXT,
  qtd INTEGER DEFAULT 0,
  validade DATE,
  status TEXT DEFAULT 'Disponível',
  localizacao TEXT,
  lote TEXT,
  data_cadastro TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ultima_movimentacao TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Movimentações
CREATE TABLE IF NOT EXISTS movements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  material_id UUID REFERENCES materials(id),
  tipo TEXT CHECK (tipo IN ('entrada', 'saida', 'ajuste')),
  quantidade INTEGER NOT NULL,
  operador_id UUID,
  motivo TEXT,
  guias_id TEXT,
  data_movimentacao TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Perfis de Usuário (Integrado com Auth)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  nome TEXT,
  role TEXT CHECK (role IN ('Administrador', 'Operador de Estoque', 'Auditor')),
  fone TEXT,
  status TEXT DEFAULT 'Ativo',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE IF EXISTS materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS profiles ENABLE ROW LEVEL SECURITY;

-- Reset de Políticas (Para evitar erro 'policy already exists')
DROP POLICY IF EXISTS "Acesso Total Autenticado" ON materials;
DROP POLICY IF EXISTS "Acesso Total Autenticado" ON movements;
DROP POLICY IF EXISTS "Acesso Total Autenticado" ON profiles;

-- Criar Políticas de Acesso (Apenas usuários logados)
CREATE POLICY "Acesso Total Autenticado" ON materials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Acesso Total Autenticado" ON movements FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Acesso Total Autenticado" ON profiles FOR ALL USING (auth.role() = 'authenticated');
