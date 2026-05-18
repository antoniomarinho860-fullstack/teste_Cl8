-- SQL para Configuração do Banco de Dados no Supabase (Classe VIII)

-- 1. Tabela de Materiais e Medicamentos
create table materials (
  id uuid default gen_random_uuid() primary key,
  nee text not null unique,
  sku text,
  nome text not null,
  tipo text check (tipo in ('hospitalar', 'farmaceutico', 'odontologico')),
  categoria text default 'Geral',
  unidade text,
  qtd integer default 0,
  validade date,
  status text default 'Disponível',
  localizacao text,
  lote text,
  data_cadastro timestamp with time zone default now(),
  ultima_movimentacao timestamp with time zone default now()
);

-- 2. Tabela de Movimentações (Entradas/Saídas)
create table movements (
  id uuid default gen_random_uuid() primary key,
  material_id uuid references materials(id),
  tipo text check (tipo in ('entrada', 'saida', 'ajuste')),
  quantidade integer not null,
  operador_id uuid, -- Referência ao auth.users se usar auth
  motivo text,
  guias_id text,
  data_movimentacao timestamp with time zone default now()
);

-- 3. Tabela de Perfis de Usuários (Extensão do Auth)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  nome text,
  role text check (role in ('Administrador', 'Operador de Estoque', 'Auditor')),
  fone text,
  status text default 'Ativo',
  updated_at timestamp with time zone default now()
);

-- Habilitar Row Level Security (RLS)
alter table materials enable row level security;
alter table movements enable row level security;
alter table profiles enable row level security;

-- Políticas de Exemplo (Acesso total para autenticados)
create policy "Acesso Total Autenticado" on materials
  for all using (auth.role() = 'authenticated');

create policy "Acesso Total Autenticado" on movements
  for all using (auth.role() = 'authenticated');

create policy "Acesso Total Autenticado" on profiles
  for all using (auth.role() = 'authenticated');
