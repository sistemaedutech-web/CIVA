/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Member {
  id: string;
  nome: string;
  whatsapp: string;
  email: string;
  cidade: string;
  estado: string;
  modelo_veiculo: string;
  ano_veiculo: number;
  foto_veiculo: string; // Base64 status or URL link
  mensagem?: string;
  status: 'Pendente' | 'Aprovado' | 'Rejeitado';
  created_at: string;
}

export interface ClubEvent {
  id: string;
  titulo: string;
  descricao: string;
  data: string; // YYYY-MM-DD format
  horario: string; // HH:MM
  local: string;
  imagem: string; // Base64 or URL path
  destaque: boolean;
}

export interface GalleryItem {
  id: string;
  imagem: string; // Base64 or URL path
  categoria: 'encontros' | 'exposições' | 'carros raros' | 'eventos' | 'bastidores';
  descricao: string;
}

export interface ClubVideo {
  id: string;
  youtube_url: string;
  titulo: string;
  descricao: string;
  created_at: string;
}

export interface SiteConfig {
  instagram_url: string;
  facebook_url: string;
  whatsapp_contato: string;
  telefone_contato: string;
  email_contato: string;
  endereco: string;
  historia_principal: string;
  historia_fundador: string;
  banner_principal: string;
}
