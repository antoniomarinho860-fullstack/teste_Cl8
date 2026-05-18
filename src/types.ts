/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  ADMIN = 'Administrador',
  OPERATOR = 'Operador de Estoque',
  AUDITOR = 'Auditor / Consulta'
}

export enum MaterialType {
  FARMACEUTICO = 'Farmacêutico',
  ODONTOLOGICO = 'Odontológico',
  HOSPITALAR = 'Hospitalar',
  MEDICAMENTO = 'Medicamento',
  MATERIAL_MEDICO_HOSPITALAR = 'Material médico-hospitalar',
  CURATIVO = 'Material de curativo',
  DESCARTAVEL = 'Material descartável',
  PERMANENTE = 'Material permanente',
  EQUIPAMENTO = 'Equipamento',
  INSUMO = 'Insumo',
  PRODUTO_SAUDE = 'Produto para saúde',
  LIMPEZA = 'Material de limpeza hospitalar',
  OUTRO = 'Outro'
}

export enum MaterialStatus {
  DISPONIVEL = 'Disponível',
  RESERVADO = 'Reservado',
  TRANSITO = 'Em trânsito',
  BLOQUEADO = 'Bloqueado',
  QUARENTENA = 'Quarentena',
  VENCIDO = 'Vendido',
  ESGOTADO = 'Esgotado',
  BAIXADO = 'Baixado',
  DEVOLVIDO = 'Devolvido',
  RECOLHIDO = 'Recolhido',
  AGUARDANDO = 'Aguardando conferência',
  PENDENTE = 'Validade pendente de conferência'
}

export interface Material {
  id: string; // ID único interno
  sku: string;
  nee: string;
  tipo: MaterialType | string;
  nome: string; // Material / Medicamento na planilha
  unidade: string;
  qtd: number;
  validade: string; // ISO string ou formatada
  diasParaVencimento: number;
  lote?: string;
  categoria?: string;
  localizacao?: string;
  prateleira?: string;
  caixa?: string;
  qtdMinima?: number;
  status: MaterialStatus;
  qrCode?: string;
  dataCadastro: string;
  ultimaMovimentacao: string;
  responsavel?: string;
  observacao?: string;
  fabricante?: string;
  marca?: string;
  anvisa?: string;
  controlado?: boolean;
  refrigeracao?: boolean;
  tempMin?: number;
  tempMax?: number;
}

export interface Movement {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  tipo: string;
  materialId: string;
  sku: string;
  nee: string;
  nome: string;
  quantidade: number;
  saldoAnterior: number;
  saldoAtual: number;
  origem: string;
  destino: string;
  guiaId?: string;
  observacao?: string;
}

export interface Guia {
  id: string;
  numero: string;
  data: string;
  hora: string;
  unidadeSolicitante: string;
  setorSolicitante: string;
  destino: string;
  status: 'Aberta' | 'Em separação' | 'Em trânsito' | 'Entregue' | 'Cancelada';
  materiais: {
    materialId: string;
    sku: string;
    nome: string;
    quantidade: number;
  }[];
}

export interface User {
  id: string;
  nome: string;
  email: string;
  role: UserRole;
  status: 'Ativo' | 'Inativo';
}
