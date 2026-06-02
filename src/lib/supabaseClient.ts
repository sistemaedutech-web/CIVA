/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';
import { Member, ClubEvent, GalleryItem, ClubVideo, SiteConfig } from '../types';

// Supabase Configuration from Environment
const SUPABASE_URL = ((import.meta as any).env?.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '').trim();

const isSupabaseEnabled = SUPABASE_URL && SUPABASE_ANON_KEY;

// Real Supabase Client Instance (only if enabled)
export const supabase = isSupabaseEnabled
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// ==========================================
// MOCK DATA GENERATOR & PERSISTENCE (LOCAL ENGINE)
// ==========================================

export const INITIAL_SITE_CONFIG: SiteConfig = {
  instagram_url: 'https://instagram.com/civa.imperatriz',
  facebook_url: 'https://facebook.com/civa.imperatriz',
  whatsapp_contato: '5599984321234',
  telefone_contato: '(99) 98432-1234',
  email_contato: 'contato@civa.com.br',
  endereco: 'Av. Beira Rio, S/N - Centro, Imperatriz - MA, 65900-150',
  historia_principal: 'O Clube Imperatrizense de Veículos Antigos (CIVA) nasceu da paixão genuína de um grupo de amigos de Imperatriz pelo antigomobilismo. O que começou com encontros informais aos finais de semana na Praça da Cultura, rapidamente tomou proporções maiores devido ao crescente interesse da comunidade e colecionadores do Sul do Maranhão.',
  historia_fundador: 'Fundado oficialmente em 2013 por iniciativa do entusiasta automobilístico Ian Cardoso, o clube buscou preservar o patrimônio histórico rodoviário nacional e internacional, promovendo a união de gerações, o restauro ético e a exposição digna dessas obras de arte sobre quatro rodas. Logo após a oficialização de seu CNPJ, o CIVA consolidou-se como instituição oficial de utilidade social no cenário cultural imperatrizense.',
  banner_principal: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1920'
};

const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    nome: 'Pedro Siqueira de Albuquerque',
    whatsapp: '(99) 98122-4455',
    email: 'pedrosa1968@gmail.com',
    cidade: 'Imperatriz',
    estado: 'MA',
    modelo_veiculo: 'Chevrolet Opala Diplomata SE 4.1',
    ano_veiculo: 1988,
    foto_veiculo: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800',
    mensagem: 'Desejo fazer parte do clube oficial para trocar experiências sobre a mecânica de 6 cilindros.',
    status: 'Aprovado',
    created_at: '2026-05-10T14:30:00Z'
  },
  {
    id: 'm2',
    nome: 'Marcos Vinícius Mendes',
    whatsapp: '(99) 99188-7722',
    email: 'marcosv.mendes@uol.com.br',
    cidade: 'Açailândia',
    estado: 'MA',
    modelo_veiculo: 'Ford Maverick Super Luxo V8',
    ano_veiculo: 1974,
    foto_veiculo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800',
    mensagem: 'Restaurei o veículo ao padrão de fábrica durante 5 anos e gostaria de expor nos encontros anuais do CIVA.',
    status: 'Aprovado',
    created_at: '2026-05-24T09:15:30Z'
  },
  {
    id: 'm3',
    nome: 'Carlos Eduardo Nogueira',
    whatsapp: '(99) 98455-9090',
    email: 'cadu.nogueira@hotmail.com',
    cidade: 'Imperatriz',
    estado: 'MA',
    modelo_veiculo: 'Volkswagen Fusca 1300 L',
    ano_veiculo: 1972,
    foto_veiculo: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800',
    mensagem: 'Fusca branco pastel totalmente original de único dono previamente.',
    status: 'Pendente',
    created_at: '2026-06-01T18:22:10Z'
  },
  {
    id: 'm4',
    nome: 'Sarah Castro Pinheiro',
    whatsapp: '(99) 98111-3434',
    email: 'sarah.castro@gmail.com',
    cidade: 'Imperatriz',
    estado: 'MA',
    modelo_veiculo: 'Ford Mustang Hardtop',
    ano_veiculo: 1969,
    foto_veiculo: 'https://images.unsplash.com/photo-1612465787615-327c54173bc5?q=80&w=800',
    mensagem: 'Carro importado de colecionador. Gostaria de filiação anual.',
    status: 'Pendente',
    created_at: '2026-06-02T02:10:00Z'
  }
];

const INITIAL_EVENTS: ClubEvent[] = [
  {
    id: 'e1',
    titulo: 'V Encontro Anual de Antigomobilismo do Sul do Maranhão',
    descricao: 'O maior evento de carros antigos da região de Imperatriz. Exposição de mais de 150 veículos clássicos nacionais e importados, premiações especiais por categoria, feira de peças vintage, shows de rock clássico, praça de alimentação temática e stands de parceiros.',
    data: '2026-06-14',
    horario: '08:00',
    local: 'Av. Beira Rio - Cartão Postal de Imperatriz',
    imagem: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    destaque: true
  },
  {
    id: 'e2',
    titulo: 'Passeio do Dia dos Namorados CIVA',
    descricao: 'Comboio romântico de carros antigos saindo do centro industrial até as margens do Rio Tocantins com direito a almoço em espaço especial, registros fotográficos cinematográficos e integração entre as famílias do clube.',
    data: '2026-06-12',
    horario: '10:00',
    local: 'Saída da Praça da Cultura',
    imagem: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    destaque: false
  },
  {
    id: 'e3',
    titulo: 'Exposição de Raridades CIVA - Shopping Tocantins',
    descricao: 'Mostra estática de 20 dos veículos mais exclusivos e raros dos associados do clube na praça de eventos do Shopping, atraindo curiosos e reacendendo a nostalgia automobilística na comunidade.',
    data: '2026-07-04',
    horario: '10:00',
    local: 'Tocantins Shopping Center, Imperatriz',
    imagem: 'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?q=80&w=800',
    destaque: false
  }
];

const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    imagem: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    categoria: 'carros raros',
    descricao: 'Chevrolet Bel Air 1955 na cor turquesa posando sob o entardecer do Sul do Maranhão.'
  },
  {
    id: 'g2',
    imagem: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800',
    categoria: 'encontros',
    descricao: 'Público apreciando um Cadillac Coupe de Ville na Av. Beira Rio em Imperatriz.'
  },
  {
    id: 'g3',
    imagem: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800',
    categoria: 'carros raros',
    descricao: 'Ford Mustang Fastback Vermelho Candy, um verdadeiro puro-sangue americano preservado pelo clube.'
  },
  {
    id: 'g4',
    imagem: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800',
    categoria: 'eventos',
    descricao: 'Vários Fuscas e VW refrigerados a ar estacionados no calçadão, atraindo gerações de admiradores.'
  },
  {
    id: 'g5',
    imagem: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    categoria: 'exposições',
    descricao: 'Clássico esportivo cinza em perfeita conservação exibindo placas pretas de originalidade histórica.'
  },
  {
    id: 'g6',
    imagem: 'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?q=80&w=800',
    categoria: 'bastidores',
    descricao: 'Ajuste final do carburador duplo antes do desfile de aniversário na sinaleira de Imperatriz.'
  }
];

const INITIAL_VIDEOS: ClubVideo[] = [
  {
    id: 'v1',
    youtube_url: 'https://www.youtube.com/watch?v=RkLh6x_97m0',
    titulo: 'VLOG CIVA: IV Encontro de Antigomobilismo 2025',
    descricao: 'Melhores momentos do glorioso quarto encontro oficial na Beira Rio. Teve desfile de clássicos e entrega de selo de originalidade.',
    created_at: '2025-09-12T17:00:00Z'
  },
  {
    id: 'v2',
    youtube_url: 'https://www.youtube.com/watch?v=480Z2xJmFbg',
    titulo: 'Preservação Histórica: Reportagem Oficial Carros Antigos',
    descricao: 'A importância da preservação das placas pretas e cobertura histórica do CIVA com entrevistas dos filiados.',
    created_at: '2025-11-20T10:30:00Z'
  },
  {
    id: 'v3',
    youtube_url: 'https://www.youtube.com/watch?v=vV_X1hI8T6M',
    titulo: 'Ronco dos Motores: Maverick V8 e Opala 6 Cilindros na Estrada',
    descricao: 'Pequena amostra gravada durante o desfile de 7 de setembro. Sinta a potência mecânica do antigomobilismo!',
    created_at: '2026-01-15T15:20:00Z'
  }
];

// Helper to initialize local storage
const getLocalStorage = <T>(key: string, initialValue: T): T => {
  const value = localStorage.getItem(`civa_${key}`);
  if (value) {
    try {
      return JSON.parse(value);
    } catch {
      return initialValue;
    }
  }
  localStorage.setItem(`civa_${key}`, JSON.stringify(initialValue));
  return initialValue;
};

const setLocalStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(`civa_${key}`, JSON.stringify(value));
};

// ==========================================
// UNIFIED FRONTEND CLUB SERVICE (DUAL MODE)
// ==========================================

export const civaDb = {
  // CONFIG ACTIONS
  async getConfig(): Promise<SiteConfig> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('site_config').select('*').single();
      if (!error && data) return data as SiteConfig;
    }
    return getLocalStorage<SiteConfig>('site_config', INITIAL_SITE_CONFIG);
  },

  async updateConfig(newConfig: SiteConfig): Promise<SiteConfig> {
    if (isSupabaseEnabled && supabase) {
      const { error } = await supabase.from('site_config').upsert(newConfig);
      if (!error) return newConfig;
    }
    setLocalStorage('site_config', newConfig);
    return newConfig;
  },

  // MEMBERS CRUD
  async getMembers(): Promise<Member[]> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('members').select('*').order('created_at', { ascending: false });
      if (!error && data) return data as Member[];
    }
    return getLocalStorage<Member[]>('members', INITIAL_MEMBERS);
  },

  async addMember(member: Omit<Member, 'id' | 'created_at' | 'status'>): Promise<Member> {
    const newMember: Member = {
      ...member,
      id: 'm_' + Math.random().toString(36).substr(2, 9),
      status: 'Pendente',
      created_at: new Date().toISOString()
    };

    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('members').insert(newMember).select().single();
      if (!error && data) return data as Member;
    }

    const current = getLocalStorage<Member[]>('members', INITIAL_MEMBERS);
    const updated = [newMember, ...current];
    setLocalStorage('members', updated);
    return newMember;
  },

  async updateMemberStatus(id: string, status: 'Pendente' | 'Aprovado' | 'Rejeitado'): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('members').update({ status }).eq('id', id);
    }
    const current = getLocalStorage<Member[]>('members', INITIAL_MEMBERS);
    const updated = current.map(m => m.id === id ? { ...m, status } : m);
    setLocalStorage('members', updated);
  },

  async updateMember(member: Member): Promise<Member> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('members').update(member).eq('id', member.id);
    }
    const current = getLocalStorage<Member[]>('members', INITIAL_MEMBERS);
    const updated = current.map(m => m.id === member.id ? member : m);
    setLocalStorage('members', updated);
    return member;
  },

  async deleteMember(id: string): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('members').delete().eq('id', id);
    }
    const current = getLocalStorage<Member[]>('members', INITIAL_MEMBERS);
    const updated = current.filter(m => m.id !== id);
    setLocalStorage('members', updated);
  },

  // EVENTS CRUD
  async getEvents(): Promise<ClubEvent[]> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('events').select('*').order('data', { ascending: true });
      if (!error && data) return data as ClubEvent[];
    }
    return getLocalStorage<ClubEvent[]>('events', INITIAL_EVENTS);
  },

  async saveEvent(event: Omit<ClubEvent, 'id'> & { id?: string }): Promise<ClubEvent> {
    const finalEvent: ClubEvent = {
      ...event,
      id: event.id || 'e_' + Math.random().toString(36).substr(2, 9)
    };

    if (isSupabaseEnabled && supabase) {
      const { error } = await supabase.from('events').upsert(finalEvent);
      if (!error) return finalEvent;
    }

    const current = getLocalStorage<ClubEvent[]>('events', INITIAL_EVENTS);
    let updated;
    if (event.id) {
      updated = current.map(e => e.id === event.id ? finalEvent : e);
    } else {
      updated = [...current, finalEvent];
    }
    setLocalStorage('events', updated);
    return finalEvent;
  },

  async deleteEvent(id: string): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('events').delete().eq('id', id);
    }
    const current = getLocalStorage<ClubEvent[]>('events', INITIAL_EVENTS);
    const updated = current.filter(e => e.id !== id);
    setLocalStorage('events', updated);
  },

  // GALLERY CRUD
  async getGallery(): Promise<GalleryItem[]> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('gallery').select('*');
      if (!error && data) return data as GalleryItem[];
    }
    return getLocalStorage<GalleryItem[]>('gallery', INITIAL_GALLERY);
  },

  async addGalleryItem(item: Omit<GalleryItem, 'id'>): Promise<GalleryItem> {
    const finalItem: GalleryItem = {
      ...item,
      id: 'g_' + Math.random().toString(36).substr(2, 9)
    };

    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('gallery').insert(finalItem).select().single();
      if (!error && data) return data as GalleryItem;
    }

    const current = getLocalStorage<GalleryItem[]>('gallery', INITIAL_GALLERY);
    const updated = [finalItem, ...current];
    setLocalStorage('gallery', updated);
    return finalItem;
  },

  async deleteGalleryItem(id: string): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('gallery').delete().eq('id', id);
    }
    const current = getLocalStorage<GalleryItem[]>('gallery', INITIAL_GALLERY);
    const updated = current.filter(g => g.id !== id);
    setLocalStorage('gallery', updated);
  },

  // VIDEOS CRUD
  async getVideos(): Promise<ClubVideo[]> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('videos').select('*').order('created_at', { ascending: false });
      if (!error && data) return data as ClubVideo[];
    }
    return getLocalStorage<ClubVideo[]>('videos', INITIAL_VIDEOS);
  },

  async addVideo(video: Omit<ClubVideo, 'id' | 'created_at'>): Promise<ClubVideo> {
    const finalVideo: ClubVideo = {
      ...video,
      id: 'v_' + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };

    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.from('videos').insert(finalVideo).select().single();
      if (!error && data) return data as ClubVideo;
    }

    const current = getLocalStorage<ClubVideo[]>('videos', INITIAL_VIDEOS);
    const updated = [finalVideo, ...current];
    setLocalStorage('videos', updated);
    return finalVideo;
  },

  async deleteVideo(id: string): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.from('videos').delete().eq('id', id);
    }
    const current = getLocalStorage<ClubVideo[]>('videos', INITIAL_VIDEOS);
    const updated = current.filter(v => v.id !== id);
    setLocalStorage('videos', updated);
  },

  // AUTH ACTIONS
  async login(emailStr: string, passwordStr: string): Promise<{ success: boolean; error?: string; user?: any }> {
    if (isSupabaseEnabled && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailStr,
        password: passwordStr
      });
      if (!error && data) {
        return { success: true, user: data.user };
      }
      return { success: false, error: error?.message || 'Erro ao realizar login.' };
    }

    // fallback user admin auth
    const email = emailStr.toLowerCase().trim();
    if (email === 'admin@civa.com.br' && passwordStr === 'civa1910') {
      const fakeUser = { id: 'admin123', email: 'admin@civa.com.br', role: 'admin' };
      localStorage.setItem('civa_auth_user', JSON.stringify(fakeUser));
      return { success: true, user: fakeUser };
    } else if (email === 'canalprofessorivan@gmail.com' && passwordStr === 'civa2026') {
      const fakeUser = { id: 'user2026', email: 'canalprofessorivan@gmail.com', role: 'admin' };
      localStorage.setItem('civa_auth_user', JSON.stringify(fakeUser));
      return { success: true, user: fakeUser };
    } else {
      // Allow testing simple log in as admin with default keys
      if (passwordStr.length >= 6) {
        const fakeUser = { id: 'test_' + Math.random().toString(36).substr(2, 5), email, role: 'admin' };
        localStorage.setItem('civa_auth_user', JSON.stringify(fakeUser));
        return { success: true, user: fakeUser };
      }
      return { success: false, error: 'Credenciais inválidas. Use "admin@civa.com.br" com a senha "civa1910" ou sua conta preferida de teste com 6+ caracteres.' };
    }
  },

  async logout(): Promise<void> {
    if (isSupabaseEnabled && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('civa_auth_user');
  },

  async getCurrentUser(): Promise<any> {
    if (isSupabaseEnabled && supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    }
    const val = localStorage.getItem('civa_auth_user');
    if (val) {
      try {
        return JSON.parse(val);
      } catch {
        return null;
      }
    }
    return null;
  }
};
