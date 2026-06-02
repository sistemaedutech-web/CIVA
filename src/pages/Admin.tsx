/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock, Mail, Key, ShieldCheck, AreaChart, Users, Calendar, Image as ImageIcon,
  Video, Settings, Plus, Trash2, Edit2, Check, X, ShieldAlert,
  Search, Filter, ExternalLink, Heart, Upload, Flame, Settings2, Globe, PlayCircle,
  Download
} from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';
import { Member, ClubEvent, GalleryItem, ClubVideo, SiteConfig } from '../types';

type DashboardTab = 'dashboard' | 'members' | 'events' | 'gallery' | 'videos' | 'settings';

export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // States for active tab and database collections
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [members, setMembers] = useState<Member[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [videos, setVideos] = useState<ClubVideo[]>([]);
  const [config, setConfig] = useState<SiteConfig | null>(null);

  // Loading, success & filter parameters
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [memberFilter, setMemberFilter] = useState<string>('Todos');

  // Multi-use form structures
  const [eventForm, setEventForm] = useState<Omit<ClubEvent, 'id'> & { id?: string }>({
    titulo: '',
    descricao: '',
    data: '',
    horario: '',
    local: '',
    imagem: '',
    destaque: false
  });
  const [isEventEditing, setIsEventEditing] = useState(false);
  const eventFileInputRef = useRef<HTMLInputElement>(null);

  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    imagem: '',
    categoria: 'encontros',
    descricao: ''
  });
  const galleryFileInputRef = useRef<HTMLInputElement>(null);

  const [videoForm, setVideoForm] = useState<Omit<ClubVideo, 'id' | 'created_at'>>({
    youtube_url: '',
    titulo: '',
    descricao: ''
  });

  const [settingsForm, setSettingsForm] = useState<SiteConfig>({
    instagram_url: '',
    facebook_url: '',
    whatsapp_contato: '',
    telefone_contato: '',
    email_contato: '',
    endereco: '',
    historia_principal: '',
    historia_fundador: '',
    banner_principal: ''
  });

  // Load Admin states
  useEffect(() => {
    const fetchUser = async () => {
      const loggedUser = await civaDb.getCurrentUser();
      setUser(loggedUser);
    };
    fetchUser();
  }, []);

  useEffect(() => {
    if (user) {
      loadTabContext();
    }
  }, [user, activeTab]);

  const loadTabContext = async () => {
    setIsTabLoading(true);
    try {
      if (activeTab === 'dashboard' || activeTab === 'members') {
        const data = await civaDb.getMembers();
        setMembers(data);
      }
      if (activeTab === 'dashboard' || activeTab === 'events') {
        const data = await civaDb.getEvents();
        setEvents(data);
      }
      if (activeTab === 'gallery') {
        const data = await civaDb.getGallery();
        setGallery(data);
      }
      if (activeTab === 'videos') {
        const data = await civaDb.getVideos();
        setVideos(data);
      }
      if (activeTab === 'settings') {
        const data = await civaDb.getConfig();
        setConfig(data);
        setSettingsForm(data);
      }
    } catch (err) {
      console.error('Erro ao buscar dados administrativos', err);
    } finally {
      setIsTabLoading(false);
    }
  };

  const showNotification = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => {
      setSaveSuccessMsg('');
    }, 4000);
  };

  // ==========================================
  // AUTHENTICATION LOGICS
  // ==========================================
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    const res = await civaDb.login(email, password);
    if (res.success) {
      setUser(res.user);
    } else {
      setLoginError(res.error || 'Erro ao realizar login.');
    }
    setIsLoggingIn(false);
  };

  const handleQuickLogin = async (profileEmail: string, profilePass: string) => {
    setEmail(profileEmail);
    setPassword(profilePass);
    setLoginError('');
    setIsLoggingIn(true);
    const res = await civaDb.login(profileEmail, profilePass);
    if (res.success) {
      setUser(res.user);
    } else {
      setLoginError(res.error || 'Erro ao efetivar login.');
    }
    setIsLoggingIn(false);
  };

  const handleLogout = async () => {
    await civaDb.logout();
    setUser(null);
    setActiveTab('dashboard');
  };

  // ==========================================
  // PROP FILIADOS ACTIONS
  // ==========================================
  const handleApproveMember = async (id: string, currentStatus: 'Pendente' | 'Aprovado' | 'Rejeitado') => {
    const nextStatus = currentStatus === 'Pendente' || currentStatus === 'Rejeitado' ? 'Aprovado' : 'Rejeitado';
    await civaDb.updateMemberStatus(id, nextStatus);
    showNotification(`Status do membro alterado para ${nextStatus} com sucesso!`);
    loadTabContext();
  };

  const handleDeleteMember = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta filiação permanentemente?')) {
      await civaDb.deleteMember(id);
      showNotification('Registro de filiação removido definitivamente.');
      loadTabContext();
    }
  };

  // ==========================================
  // EVENTS MANAGEMENT ACTIONS
  // ==========================================
  const selectEventForEdit = (ev: ClubEvent) => {
    setEventForm({
      id: ev.id,
      titulo: ev.titulo,
      descricao: ev.descricao,
      data: ev.data,
      horario: ev.horario,
      local: ev.local,
      imagem: ev.imagem,
      destaque: ev.destaque
    });
    setIsEventEditing(true);
  };

  const resetEventForm = () => {
    setEventForm({
      titulo: '',
      descricao: '',
      data: '',
      horario: '',
      local: '',
      imagem: '',
      destaque: false
    });
    setIsEventEditing(false);
  };

  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.titulo || !eventForm.data || !eventForm.imagem) {
      alert('Preencha título, data e adicione uma imagem para o evento.');
      return;
    }

    await civaDb.saveEvent(eventForm);
    showNotification(eventForm.id ? 'Evento reconfigurado com êxito!' : 'Novo evento cadastrado com sucesso!');
    resetEventForm();
    loadTabContext();
  };

  const handleDeleteEvent = async (id: string) => {
    if (window.confirm('Excluir este evento do calendário?')) {
      await civaDb.deleteEvent(id);
      showNotification('Evento removido do calendário.');
      loadTabContext();
    }
  };

  const handleEventPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const r = new FileReader();
      r.onload = (uploadEvent) => {
        setEventForm(prev => ({ ...prev, imagem: uploadEvent.target?.result as string }));
      };
      r.readAsDataURL(file);
    }
  };

  // ==========================================
  // GALLERY MANAGEMENT ACTIONS
  // ==========================================
  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.imagem || !galleryForm.descricao) {
      alert('Adicione uma foto e insira uma descrição.');
      return;
    }

    await civaDb.addGalleryItem(galleryForm);
    showNotification('Foto inserida ao acervo da galeria!');
    setGalleryForm({ imagem: '', categoria: 'encontros', descricao: '' });
    loadTabContext();
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (window.confirm('Remover esta imagem definitivamente da galeria?')) {
      await civaDb.deleteGalleryItem(id);
      showNotification('Foto removida da galeria.');
      loadTabContext();
    }
  };

  const handleGalleryPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const r = new FileReader();
      r.onload = (uploadEvent) => {
        setGalleryForm(prev => ({ ...prev, imagem: uploadEvent.target?.result as string }));
      };
      r.readAsDataURL(file);
    }
  };

  // ==========================================
  // VIDEOS MANAGEMENT ACTIONS
  // ==========================================
  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoForm.youtube_url || !videoForm.titulo) {
      alert('Forneça a URL do vídeo do YouTube e o respectivo título.');
      return;
    }

    await civaDb.addVideo(videoForm);
    showNotification('Vídeo anexado com sucesso!');
    setVideoForm({ youtube_url: '', titulo: '', descricao: '' });
    loadTabContext();
  };

  const handleDeleteVideo = async (id: string) => {
    if (window.confirm('Excluir este vídeo do acervo público?')) {
      await civaDb.deleteVideo(id);
      showNotification('Vídeo removido da cinemateca.');
      loadTabContext();
    }
  };

  // ==========================================
  // SETTINGS RECONFIGURATION ACTIONS
  // ==========================================
  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await civaDb.updateConfig(settingsForm);
    showNotification('Configurações institucionais atualizadas integralmente!');
    loadTabContext();
  };

  const handleSettingsBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const r = new FileReader();
      r.onload = (uploadEvent) => {
        setSettingsForm(prev => ({ ...prev, banner_principal: uploadEvent.target?.result as string }));
      };
      r.readAsDataURL(file);
    }
  };

  // Filtering members lists
  const filteredMembers = members.filter(m => {
    const matchesSearch =
      m.nome.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.modelo_veiculo.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.email.toLowerCase().includes(memberSearch.toLowerCase());

    const matchesStatus = memberFilter === 'Todos' || m.status === memberFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate stats for overview
  const totalFiliados = members.length;
  const pendentesFiliados = members.filter(m => m.status === 'Pendente').length;
  const aprovadosFiliados = members.filter(m => m.status === 'Aprovado').length;
  const totalEvents = events.length;

  return (
    <div className="pt-24 pb-16 min-h-screen bg-carbon-black font-sans text-ice-white">
      
      {/* SUCCESS POPUP ALERT */}
      <AnimatePresence>
        {saveSuccessMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-6 left-1/2 z-50 py-3 px-6 rounded-xl bg-brand-gold text-carbon-black font-bold text-sm tracking-wide shadow-2xl flex items-center space-x-2 border border-yellow-300/40"
          >
            <ShieldCheck className="w-5 h-5 shrink-0 text-carbon-black" />
            <span>{saveSuccessMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* -------------------------------------- */}
      {/* PORTAL LOGIN SCREEN */}
      {/* -------------------------------------- */}
      {!user ? (
        <div className="max-w-[480px] mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-carbon-dark rounded-3xl border border-carbon-gray p-8 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden text-center"
          >
            {/* Glossy top decoration */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-brand-red via-brand-gold to-brand-red"></div>

            <div className="space-y-2">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-red to-carbon-black flex items-center justify-center p-3 border border-brand-red/30 shadow-[0_0_20px_rgba(185,28,28,0.3)]">
                <Lock className="w-7 h-7 text-brand-gold" />
              </div>
              <h1 className="font-display font-bold text-2xl uppercase tracking-wider text-white">Acesso Restrito</h1>
              <p className="text-carbon-light text-xs uppercase tracking-widest font-mono">Conselho Administrativo CIVA</p>
            </div>

            {loginError && (
              <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-brand-red-light text-xs flex items-center space-x-2 text-left">
                <ShieldAlert className="w-4 h-4 shrink-0 text-brand-red" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-carbon-light uppercase tracking-widest font-semibold">E-mail administrativo *</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@civa.com.br"
                    className="w-full bg-carbon-black rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-carbon-light uppercase tracking-widest font-semibold">Chave de Segurança *</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-carbon-black rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full inline-flex items-center justify-center space-x-2.5 py-3 rounded-lg bg-gradient-to-r from-brand-red to-red-800 hover:from-brand-red-light hover:to-brand-red disabled:from-carbon-gray/50 text-white font-bold text-xs uppercase tracking-widest border border-red-400/10 cursor-pointer shadow-lg"
              >
                {isLoggingIn ? (
                  <span className="animate-spin h-4 w-4 border-2 border-white rounded-full border-t-transparent"></span>
                ) : (
                  <>
                    <ShieldCheck className="w-4.5 h-4.5" />
                    <span>Conectar ao Sistema</span>
                  </>
                )}
              </button>
            </form>

            <div className="h-[1px] bg-carbon-gray/50 my-2"></div>

            {/* Quick Testing Profiles widget */}
            <div className="space-y-2 text-left">
              <span className="block text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold text-center">Acesso Rápido para Avaliação</span>
              
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin@civa.com.br', 'civa1910')}
                  className="p-3 rounded-xl bg-carbon-black/60 hover:bg-carbon-gray/50 border border-carbon-gray text-left text-xs transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-semibold text-white block">Secretaria Geral CIVA</span>
                    <span className="text-carbon-light font-mono text-[9px]">admin@civa.com.br (civa1910)</span>
                  </div>
                  <Check className="w-4 h-4 text-brand-gold" />
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('canalprofessorivan@gmail.com', 'civa2026')}
                  className="p-3 rounded-xl bg-carbon-black/60 hover:bg-carbon-gray/50 border border-carbon-gray text-left text-xs transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-semibold text-white block">Avaliação Professor Ivan</span>
                    <span className="text-carbon-light font-mono text-[9px]">canalprofessorivan@gmail.com (civa2026)</span>
                  </div>
                  <Check className="w-4 h-4 text-brand-gold" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : (

        /* -------------------------------------- */
        /* AUTHENTICATED CORED BOARD PANEL */
        /* -------------------------------------- */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
            
            {/* SIDEBAR FIXED LAYOUT CONTROLLER */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Profile Card Summary */}
              <div className="bg-carbon-dark rounded-2xl border border-carbon-gray p-5 text-left relative overflow-hidden">
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-brand-red/10 border border-brand-red/35">
                    <ShieldCheck className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-white text-xs font-bold block truncate">Administrador Geral</span>
                    <span className="text-carbon-light text-[10px] font-mono truncate block lowercase">{user.email}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="mt-4 flex items-center justify-center space-x-1 w-full bg-carbon-black hover:bg-brand-red/80 hover:text-white border border-carbon-gray py-2 px-3 rounded-xl text-carbon-light font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Sair do Sistema</span>
                </button>
              </div>

              {/* Tabs list navigation buttons */}
              <div className="bg-carbon-dark rounded-2xl border border-carbon-gray overflow-hidden p-2 text-left">
                <span className="block text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold px-3 py-2 border-b border-carbon-gray mb-2">Painel de Comandos</span>
                
                <ul className="space-y-1.5">
                  {[
                    { id: 'dashboard', label: 'Painel Geral', icon: AreaChart },
                    { id: 'members', label: 'Membros Filiados', icon: Users, badge: pendentesFiliados },
                    { id: 'events', label: 'Gerenciar Eventos', icon: Calendar },
                    { id: 'gallery', label: 'Fotos Galeria', icon: ImageIcon },
                    { id: 'videos', label: 'Biblioteca Vídeos', icon: Video },
                    { id: 'settings', label: 'Configurações Site', icon: Settings }
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const isTabActive = activeTab === tab.id;

                    return (
                      <li key={tab.id}>
                        <button
                          onClick={() => {
                            setActiveTab(tab.id as DashboardTab);
                            resetEventForm();
                          }}
                          className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                            isTabActive
                              ? 'bg-gradient-to-r from-brand-red to-red-800 text-white shadow-md'
                              : 'text-carbon-light hover:text-white hover:bg-carbon-gray/30'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <TabIcon className={`w-4 h-4 ${isTabActive ? 'text-white' : 'text-brand-gold'}`} />
                            <span>{tab.label}</span>
                          </div>
                          {tab.badge && tab.badge > 0 ? (
                            <span className="py-0.5 px-2 rounded-full bg-brand-gold text-carbon-black text-[9px] font-bold">
                              {tab.badge}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Help box */}
              <div className="hidden lg:block bg-carbon-black border border-carbon-gray p-4 rounded-xl text-left">
                <span className="block font-mono text-[9px] text-brand-gold font-bold uppercase tracking-widest">Ajuda de Operação</span>
                <p className="text-[11px] text-carbon-light leading-relaxed mt-2.5">
                  Todas as modificações ou exclusões efetuadas nestas seções serão replicadas e atualizadas em tempo real nos menus correspondentes do portal para o usuário final.
                </p>
              </div>

            </div>

            {/* CORE CONTENT REGION */}
            <div className="lg:col-span-9 bg-carbon-dark rounded-3xl border border-carbon-gray p-6 sm:p-8 min-h-[500px]">
              
              {isTabLoading ? (
                <div className="flex flex-col items-center justify-center h-96 space-y-3">
                  <span className="animate-spin h-8 w-8 border-4 border-brand-red border-t-transparent rounded-full mb-2"></span>
                  <p className="text-carbon-light text-sms font-mono uppercase tracking-widest">Sincronizando Banco de Dados...</p>
                </div>
              ) : (
                
                /* TAB-BASED CONDITIONAL RENDERING */
                <div className="space-y-6">
                  
                  {/* TAB 1: DASHBOARD OVERVIEW */}
                  {activeTab === 'dashboard' && (
                    <div className="space-y-8 text-left">
                      <div className="flex justify-between items-center border-b border-carbon-gray pb-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Painel de Resumo</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Indicadores do Clube</p>
                        </div>
                        <span className="text-[10px] font-mono text-brand-gold border border-brand-gold/30 rounded py-1 px-2">STATUS: ATIVO</span>
                      </div>

                      {/* Stat grid widgets */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-carbon-black p-5 rounded-2xl border border-carbon-gray">
                          <span className="text-[10px] font-mono text-carbon-light uppercase tracking-widest block font-bold">Total Prone</span>
                          <span className="text-2xl sm:text-3xl font-display font-bold text-white block mt-2">{totalFiliados}</span>
                          <span className="text-[9px] font-mono text-brand-gold uppercase block mt-1">Filiados Cadastrados</span>
                        </div>
                        <div className="bg-carbon-black p-5 rounded-2xl border border-carbon-gray">
                          <span className="text-[10px] font-mono text-brand-red-light uppercase tracking-widest block font-bold">Propostas Pendentes</span>
                          <span className="text-2xl sm:text-3xl font-display font-bold text-brand-red block mt-2">{pendentesFiliados}</span>
                          <span className="text-[9px] font-mono text-brand-gold uppercase block mt-1">Aguardam Avaliação</span>
                        </div>
                        <div className="bg-carbon-black p-5 rounded-2xl border border-carbon-gray">
                          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">Membros Ativos</span>
                          <span className="text-2xl sm:text-3xl font-display font-bold text-emerald-300 block mt-2">{aprovadosFiliados}</span>
                          <span className="text-[9px] font-mono text-brand-gold uppercase block mt-1">Regulares e Aprovados</span>
                        </div>
                        <div className="bg-carbon-black p-5 rounded-2xl border border-carbon-gray">
                          <span className="text-[10px] font-mono text-carbon-light uppercase tracking-widest block font-bold">Agenda</span>
                          <span className="text-2xl sm:text-3xl font-display font-bold text-white block mt-2">{totalEvents}</span>
                          <span className="text-[9px] font-mono text-brand-gold uppercase block mt-1">Eventos Planejados</span>
                        </div>
                      </div>

                      {/* DOWNLOAD WEBSITE BACKUP CONTAINER */}
                      <div className="p-5 sm:p-6 rounded-none border border-carbon-gray bg-black/40 text-left relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_20px_rgba(212,175,55,0.05)]">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-brand-gold/10 border border-brand-gold/30 text-brand-gold shrink-0 rotate-45">
                            <Download className="w-5 h-5 -rotate-45" />
                          </div>
                          <div>
                            <h3 className="font-serif italic text-lg text-white leading-tight">Exportar Backup Integral</h3>
                            <p className="text-xs text-carbon-light leading-relaxed mt-1.5 max-w-xl">
                              Baixe todo o código fonte e os arquivos de desenvolvimento do CIVA compactados em um arquivo ZIP. Perfeito para restaurar, hospedar ou realizar modificações offline.
                            </p>
                          </div>
                        </div>
                        <a
                          href="/api/download-zip"
                          download
                          className="w-full md:w-auto shrink-0 inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-brand-gold hover:bg-white text-black hover:text-black font-bold uppercase tracking-wider text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.15)] rounded-none"
                          id="admin-download-site-zip"
                        >
                          <Download className="w-4 h-4" />
                          <span>Baixar Código Fonte (ZIP)</span>
                        </a>
                      </div>

                      {/* Pending proposals alerts block */}
                      <div className="space-y-3">
                        <h3 className="font-display font-bold text-md text-white tracking-widest uppercase pb-1 border-b border-carbon-gray/50 flex items-center justify-between">
                          <span>Filiações Aguardando Aprovação</span>
                          <span className="text-[10px] bg-brand-red/10 text-brand-red py-0.5 px-2 rounded">{pendentesFiliados} Propostas</span>
                        </h3>

                        {members.filter(m => m.status === 'Pendente').length === 0 ? (
                          <div className="p-8 rounded-2xl bg-carbon-black/40 border border-carbon-gray text-center">
                            <ShieldCheck className="w-8 h-8 text-neutral-500 mx-auto mb-2" />
                            <p className="text-carbon-light text-sm font-semibold">Tudo em dia! Zero propostas aguardando aprovação.</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {members.filter(m => m.status === 'Pendente').map(p => (
                              <div key={p.id} className="p-4 rounded-xl bg-carbon-black border border-carbon-gray/80 space-y-3 flex flex-col justify-between">
                                <div className="space-y-1">
                                  <span className="text-xs text-brand-gold font-mono uppercase block">{p.modelo_veiculo} ({p.ano_veiculo})</span>
                                  <h4 className="text-sm font-semibold text-white leading-tight">{p.nome}</h4>
                                  <span className="text-[11px] text-carbon-light block font-mono">{p.cidade} - {p.estado}</span>
                                </div>
                                <div className="pt-2 border-t border-carbon-gray/40 flex items-center justify-between">
                                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Ação Pendente</span>
                                  <button
                                    onClick={() => setActiveTab('members')}
                                    className="text-xs text-brand-red hover:text-white transition-colors flex items-center font-bold"
                                  >
                                    <span>Avaliar Ficha</span>
                                    <Plus className="w-3.5 h-3.5 ml-1" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: MEMBERS DATABASE PANELS */}
                  {activeTab === 'members' && (
                    <div className="space-y-6 text-left">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-carbon-gray pb-4 gap-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Filiados Cadastrados</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Gestão Cadastral</p>
                        </div>
                        
                        {/* Search + Filter tool row */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          {/* Search bar */}
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                            <input
                              type="text"
                              placeholder="Pesquisar..."
                              value={memberSearch}
                              onChange={(e) => setMemberSearch(e.target.value)}
                              className="bg-carbon-black rounded-lg border border-carbon-gray text-xs outline-none focus:border-brand-red pl-9 pr-4 py-2 w-full sm:w-48 text-white"
                            />
                          </div>

                          {/* Filter select box */}
                          <select
                            value={memberFilter}
                            onChange={(e) => setMemberFilter(e.target.value)}
                            className="bg-carbon-black text-xs rounded-lg border border-carbon-gray px-3 py-2 text-white outline-none focus:border-brand-red"
                          >
                            <option value="Todos">Todos Status</option>
                            <option value="Pendente">Pendentes</option>
                            <option value="Aprovado">Aprovados (Ativos)</option>
                            <option value="Rejeitado">Rejeitados</option>
                          </select>
                        </div>
                      </div>

                      {/* Display proposed list row */}
                      {filteredMembers.length === 0 ? (
                        <div className="text-center py-16 bg-carbon-black/20 rounded-2xl border border-carbon-gray border-dashed">
                          <Users className="w-10 h-10 text-carbon-light mx-auto mb-2" />
                          <h4 className="text-white font-bold text-sm">Nenhum membro filiado corresponde aos critérios</h4>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {filteredMembers.map(m => (
                            <div key={m.id} className="p-5 rounded-2xl bg-carbon-black border border-carbon-gray flex flex-col md:flex-row items-stretch gap-5 justify-between">
                              {/* Left profile block */}
                              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                                <div className="w-full sm:w-36 h-24 shrink-0 rounded-xl overflow-hidden bg-carbon-dark border border-carbon-gray relative group">
                                  <img
                                    src={m.foto_veiculo}
                                    alt="Carro do Filiado"
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                  />
                                  <a
                                    href={m.foto_veiculo}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Ampliar Original"
                                    className="absolute bottom-1 right-1 p-1 rounded bg-black/75 hover:bg-brand-red text-white text-[9px] font-mono leading-none flex items-center transition-colors"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>

                                <div className="space-y-2 text-left">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xs uppercase font-mono font-bold text-brand-gold">
                                      {m.modelo_veiculo} ({m.ano_veiculo})
                                    </span>
                                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase ${
                                      m.status === 'Aprovado' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' :
                                      m.status === 'Pendente' ? 'bg-amber-950 text-amber-400 border border-amber-500/20' :
                                      'bg-red-950 text-red-400 border border-red-500/20'
                                    }`}>
                                      {m.status}
                                    </span>
                                  </div>

                                  <h4 className="text-base font-bold text-white leading-tight">{m.nome}</h4>
                                  
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-carbon-light font-mono">
                                    <span>E-mail: {m.email}</span>
                                    <span>WhatsApp: {m.whatsapp}</span>
                                    <span>Local: {m.cidade}/{m.estado}</span>
                                  </div>

                                  {m.mensagem && (
                                    <p className="text-xs text-neutral-400 italic bg-carbon-dark/50 p-2 rounded-lg border border-carbon-gray/30 mt-1 max-w-xl">
                                      "{m.mensagem}"
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* Right dynamic action controls */}
                              <div className="flex flex-row md:flex-col justify-end items-center gap-2 border-t md:border-t-0 md:border-l border-carbon-gray pt-4 md:pt-0 md:pl-5 shrink-0">
                                <button
                                  onClick={() => handleApproveMember(m.id, m.status)}
                                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider w-full md:w-32 flex items-center justify-center space-x-1.5 cursor-pointer ${
                                    m.status === 'Aprovado'
                                      ? 'bg-amber-600 hover:bg-amber-700 text-carbon-black'
                                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                  }`}
                                >
                                  {m.status === 'Aprovado' ? (
                                    <>
                                      <X className="w-3.5 h-3.5" />
                                      <span>Reprovar</span>
                                    </>
                                  ) : (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Aprovar</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  onClick={() => handleDeleteMember(m.id)}
                                  className="px-4 py-2 rounded-lg bg-red-950/40 hover:bg-brand-red border border-red-500/20 text-brand-red-light hover:text-white text-xs font-bold uppercase tracking-wider w-full md:w-32 flex items-center justify-center space-x-1.5 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Excluir</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: CALENDAR EVENTS CRUD EDITOR */}
                  {activeTab === 'events' && (
                    <div className="space-y-8 text-left">
                      <div className="flex justify-between items-center border-b border-carbon-gray pb-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Agenda e Cronograma</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Gerenciar Encontros</p>
                        </div>
                        {isEventEditing && (
                          <button
                            onClick={resetEventForm}
                            className="bg-carbon-black text-xs font-mono py-1.5 px-3.5 border border-carbon-gray hover:text-brand-gold text-white rounded cursor-pointer"
                          >
                            Voltar / Limpar Form
                          </button>
                        )}
                      </div>

                      {/* Event creation / Edit form panel */}
                      <form onSubmit={handleEventSubmit} className="bg-carbon-black/60 rounded-2xl border border-carbon-gray p-6 space-y-4">
                        <h3 className="font-display font-semibold text-sm text-brand-gold uppercase tracking-widest border-l-2 border-brand-red pl-2.5 mb-2">
                          {isEventEditing ? `Editar Evento: ${eventForm.titulo}` : 'Criar Novo Evento de Calendário'}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Título do Evento *</label>
                            <input
                              type="text"
                              required
                              value={eventForm.titulo}
                              onChange={(e) => setEventForm(prev => ({ ...prev, titulo: e.target.value }))}
                              placeholder="Ex: Concours d'Elegance Imperatriz"
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none outline-transparent"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Local do Evento *</label>
                            <input
                              type="text"
                              required
                              value={eventForm.local}
                              onChange={(e) => setEventForm(prev => ({ ...prev, local: e.target.value }))}
                              placeholder="Ex: Praça de Eventos Beira Rio"
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Data do Evento *</label>
                            <input
                              type="date"
                              required
                              value={eventForm.data}
                              onChange={(e) => setEventForm(prev => ({ ...prev, data: e.target.value }))}
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Horário *</label>
                            <input
                              type="time"
                              required
                              value={eventForm.horario}
                              onChange={(e) => setEventForm(prev => ({ ...prev, horario: e.target.value }))}
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Banner de Destaque?</label>
                            <div className="flex items-center h-10.5">
                              <label className="flex items-center space-x-2 text-xs font-medium cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={eventForm.destaque}
                                  onChange={(e) => setEventForm(prev => ({ ...prev, destaque: e.target.checked }))}
                                  className="w-4 h-4 text-brand-red rounded focus:ring-transparent border-carbon-gray bg-carbon-dark"
                                />
                                <span className="text-carbon-light">Marcar como Evento Destaque</span>
                              </label>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                          {/* Rich Description */}
                          <div className="space-y-1 md:col-span-8">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Resumo e Regras do Evento *</label>
                            <textarea
                              rows={3}
                              value={eventForm.descricao}
                              onChange={(e) => setEventForm(prev => ({ ...prev, descricao: e.target.value }))}
                              placeholder="Forneça cronogramas, regulamentos de ingresso, custos de inscrição e regras gerais..."
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none resize-none"
                            />
                          </div>

                          {/* Image Dropzone selector */}
                          <div className="space-y-1 md:col-span-4">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Capa do Evento *</label>
                            <div
                              onClick={() => eventFileInputRef.current?.click()}
                              className="h-24 bg-carbon-dark rounded-xl border border-dashed border-carbon-gray hover:border-brand-red/60 transition-colors flex flex-col items-center justify-center cursor-pointer p-2 relative overflow-hidden"
                            >
                              <input
                                ref={eventFileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleEventPhotoUpload}
                                className="hidden"
                              />
                              {eventForm.imagem ? (
                                <img src={eventForm.imagem} alt="Crop cover" className="w-full h-full object-cover" />
                              ) : (
                                <div className="text-center text-carbon-light">
                                  <Upload className="w-5 h-5 mx-auto text-brand-gold mb-1" />
                                  <span className="text-[10px] block leading-none">Inserir Capa</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end pt-3">
                          <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-red to-red-800 hover:from-white hover:to-white text-white hover:text-carbon-black font-bold text-xs uppercase tracking-widest shadow cursor-pointer border border-red-500/20"
                          >
                            <span>{eventForm.id ? 'Salvar Edições' : 'Criar Evento no Mapa'}</span>
                          </button>
                        </div>
                      </form>

                      {/* Listing current active events */}
                      <div className="space-y-3">
                        <span className="block text-xs font-mono text-brand-gold uppercase tracking-wider font-bold">Eventos Ativos no Sistema</span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {events.map((e) => (
                            <div key={e.id} className="p-4 rounded-xl bg-carbon-black border border-carbon-gray flex items-center justify-between gap-4">
                              <div className="flex items-center space-x-3.5 min-w-0">
                                <div className="w-16 h-12 rounded-lg bg-carbon-dark shrink-0 overflow-hidden border border-carbon-gray/50">
                                  <img src={e.imagem} alt="Capa" className="w-full h-full object-cover" />
                                </div>
                                <div className="min-w-0">
                                  <h4 className="text-sm font-bold text-white leading-tight truncate">{e.titulo}</h4>
                                  <div className="flex items-center space-x-2 text-[10px] text-carbon-light font-mono mt-1">
                                    <span>{new Date(e.data).toLocaleDateString('pt-BR')}</span>
                                    <span>•</span>
                                    <span>{e.local}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-1.5 shrink-0">
                                <button
                                  onClick={() => selectEventForEdit(e)}
                                  className="p-1.5 rounded bg-carbon-gray hover:text-brand-gold text-carbon-light transition-colors"
                                  title="Editar"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteEvent(e.id)}
                                  className="p-1.5 rounded bg-carbon-gray hover:text-brand-red hover:bg-brand-red/10 text-carbon-light transition-colors"
                                  title="Excluir"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: GALLERY MANAGEMENT */}
                  {activeTab === 'gallery' && (
                    <div className="space-y-8 text-left">
                      <div className="flex justify-between items-center border-b border-carbon-gray pb-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Acervo da Galeria</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Gestão de Mídia</p>
                        </div>
                      </div>

                      {/* Photo insert dropzone */}
                      <form onSubmit={handleGallerySubmit} className="bg-carbon-black/60 rounded-2xl border border-carbon-gray p-6 space-y-4">
                        <h3 className="font-display font-semibold text-sm text-brand-gold uppercase tracking-widest border-l-2 border-brand-red pl-2.5 mb-2">
                          Inserir Nova Imagem de Carro no Catálogo
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            {/* Category select */}
                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Categoria da Foto *</label>
                              <select
                                value={galleryForm.categoria}
                                onChange={(e) => setGalleryForm(prev => ({ ...prev, categoria: e.target.value as any }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray text-white text-sm px-4 py-2.5 outline-none focus:border-brand-red"
                              >
                                <option value="encontros">Encontros do Clube</option>
                                <option value="exposições">Exposições Estáticas</option>
                                <option value="carros raros">Carros Raros e Exclusivos</option>
                                <option value="eventos">Eventos Oficiais</option>
                                <option value="bastidores">Bastidores e Oficinas</option>
                              </select>
                            </div>

                            {/* Brief desc */}
                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Legenda / Descrição *</label>
                              <input
                                type="text"
                                required
                                value={galleryForm.descricao}
                                onChange={(e) => setGalleryForm(prev => ({ ...prev, descricao: e.target.value }))}
                                placeholder="Ex: Chevrolet Corvette Stingray 1974 de único dono"
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-3 outline-none"
                              />
                            </div>
                          </div>

                          {/* Image upload preview */}
                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Arquivo Gráfico *</label>
                            <div
                              onClick={() => galleryFileInputRef.current?.click()}
                              className="h-32 bg-carbon-dark rounded-xl border border-dashed border-carbon-gray hover:border-brand-red/60 transition-colors flex flex-col items-center justify-center cursor-pointer relative overflow-hidden"
                            >
                              <input
                                ref={galleryFileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleGalleryPhotoUpload}
                                className="hidden"
                              />
                              {galleryForm.imagem ? (
                                <img src={galleryForm.imagem} alt="Ready" className="w-full h-full object-cover" />
                              ) : (
                                <div className="text-center text-carbon-light">
                                  <Upload className="w-6 h-6 mx-auto text-brand-gold mb-1" />
                                  <span className="text-[11px] block text-white font-semibold">Anexar Fotografia</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end pt-2 border-t border-carbon-gray/30">
                          <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-red to-red-800 text-white font-bold text-xs uppercase tracking-widest shadow cursor-pointer border border-red-500/20"
                          >
                            <span>Adicionar a Galeria</span>
                          </button>
                        </div>
                      </form>

                      {/* Display grid lists with delete cues */}
                      <div className="space-y-3">
                        <span className="block text-xs font-mono text-brand-gold uppercase tracking-wider font-bold">Fotos no Acervo ({gallery.length})</span>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {gallery.map(g => (
                            <div key={g.id} className="relative rounded-xl overflow-hidden aspect-video group bg-carbon-black border border-carbon-gray h-[130px]">
                              <img src={g.imagem} alt="Legenda" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                                <span className="text-[8px] bg-brand-gold text-carbon-black rounded py-0.5 px-1 font-mono uppercase font-bold w-max self-end">{g.categoria}</span>
                                <button
                                  onClick={() => handleDeleteGalleryItem(g.id)}
                                  className="p-1.5 rounded-md bg-brand-red hover:bg-brand-red-light text-white w-max mx-auto shadow cursor-pointer"
                                  title="Remover"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: VIDEO CATALOG MANAGE */}
                  {activeTab === 'videos' && (
                    <div className="space-y-8 text-left">
                      <div className="flex justify-between items-center border-b border-carbon-gray pb-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Cinemateca de Clássicos</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Gerenciar Vídeos</p>
                        </div>
                      </div>

                      {/* Video embed creator */}
                      <form onSubmit={handleVideoSubmit} className="bg-carbon-black/60 rounded-2xl border border-carbon-gray p-6 space-y-4">
                        <h3 className="font-display font-semibold text-sm text-brand-gold uppercase tracking-widest border-l-2 border-brand-red pl-2.5 mb-2">
                          Registrar Novo Vídeo (YouTube)
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Título do Vídeo *</label>
                            <input
                              type="text"
                              required
                              value={videoForm.titulo}
                              onChange={(e) => setVideoForm(prev => ({ ...prev, titulo: e.target.value }))}
                              placeholder="Ex: Reportagem IV Encontro CIVA"
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Link do YouTube *</label>
                            <input
                              type="text"
                              required
                              value={videoForm.youtube_url}
                              onChange={(e) => setVideoForm(prev => ({ ...prev, youtube_url: e.target.value }))}
                              placeholder="Ex: https://www.youtube.com/watch?v=RkLh6x_97m0"
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Descrição Curta *</label>
                            <input
                              type="text"
                              required
                              value={videoForm.descricao}
                              onChange={(e) => setVideoForm(prev => ({ ...prev, descricao: e.target.value }))}
                              placeholder="Resumo do evento retratado..."
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-2 border-t border-carbon-gray/30">
                          <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-red to-red-800 text-white font-bold text-xs uppercase tracking-widest shadow cursor-pointer border border-red-500/20"
                          >
                            <span>Anexar Vídeo</span>
                          </button>
                        </div>
                      </form>

                      {/* Displaying video grid entries */}
                      <div className="space-y-3">
                        <span className="block text-xs font-mono text-brand-gold uppercase tracking-wider font-bold">Vídeos Ativos no Portal</span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {videos.map(v => (
                            <div key={v.id} className="p-4 rounded-xl bg-carbon-black border border-carbon-gray flex items-center justify-between gap-4">
                              <div className="flex items-center space-x-3 min-w-0">
                                <PlayCircle className="w-8 h-8 text-brand-gold shrink-0" />
                                <div className="min-w-0 text-left">
                                  <h4 className="text-sm font-bold text-white truncate leading-tight">{v.titulo}</h4>
                                  <span className="text-[10px] text-carbon-light font-mono truncate block mt-0.5">{v.youtube_url}</span>
                                </div>
                              </div>

                              <button
                                onClick={() => handleDeleteVideo(v.id)}
                                className="p-1.5 rounded-lg bg-carbon-gray hover:bg-brand-red hover:text-white text-carbon-light transition-colors cursor-pointer"
                                title="Excluir Vídeo"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 6: SETTINGS RECONFIGURATION ACTIONS */}
                  {activeTab === 'settings' && (
                    <div className="space-y-8 text-left">
                      <div className="flex justify-between items-center border-b border-carbon-gray pb-4">
                        <div>
                          <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">Configurações do Portal</h2>
                          <p className="text-xs text-carbon-light font-mono uppercase mt-0.5">Controlador Geral de Redes e Textos</p>
                        </div>
                      </div>

                      <form onSubmit={handleSettingsSubmit} className="space-y-6">
                        
                        {/* 1. RedesSociais e Contatos */}
                        <div className="bg-carbon-black/60 rounded-2xl border border-carbon-gray p-6 space-y-4">
                          <h3 className="text-sm font-bold font-display text-brand-gold uppercase tracking-widest border-l-2 border-brand-red pl-2.5 mb-2 flex items-center">
                            <Settings2 className="w-4 h-4 text-brand-red mr-2" />
                            Contatos e Redes Sociais
                          </h3>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Perfil Instagram Link</label>
                              <input
                                type="text"
                                value={settingsForm.instagram_url}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, instagram_url: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Perfil Facebook Link</label>
                              <input
                                type="text"
                                value={settingsForm.facebook_url}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, facebook_url: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">WhatsApp de Atendimento (Apenas números)</label>
                              <input
                                type="text"
                                value={settingsForm.whatsapp_contato}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, whatsapp_contato: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Celular/Fixo Formatado</label>
                              <input
                                type="text"
                                value={settingsForm.telefone_contato}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, telefone_contato: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">E-mail para Oficiais</label>
                              <input
                                type="email"
                                value={settingsForm.email_contato}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, email_contato: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Sede Física (Endereço Completo)</label>
                            <input
                              type="text"
                              value={settingsForm.endereco}
                              onChange={(e) => setSettingsForm(prev => ({ ...prev, endereco: e.target.value }))}
                              className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none"
                            />
                          </div>
                        </div>

                        {/* 2. Textos institucionais e banner */}
                        <div className="bg-carbon-black/60 rounded-2xl border border-carbon-gray p-6 space-y-4">
                          <h3 className="text-sm font-bold font-display text-brand-gold uppercase tracking-widest border-l-2 border-brand-red pl-2.5 mb-2 flex items-center">
                            <Globe className="w-4 h-4 text-brand-red mr-2" />
                            Conteúdo Institucional
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">Nossa História (Parágrafo Inicial)</label>
                              <textarea
                                rows={4}
                                value={settingsForm.historia_principal}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, historia_principal: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none resize-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-mono text-carbon-light uppercase tracking-wider block font-bold">História do Fundador / CNPJ de 2013</label>
                              <textarea
                                rows={4}
                                value={settingsForm.historia_fundador}
                                onChange={(e) => setSettingsForm(prev => ({ ...prev, historia_fundador: e.target.value }))}
                                className="w-full bg-carbon-dark rounded-xl border border-carbon-gray focus:border-brand-red text-white text-sm px-4 py-2.5 outline-none resize-none"
                              />
                            </div>
                          </div>

                          {/* Banner uploader preview */}
                          <div className="space-y-1">
                            <label className="text-xs font-mono text-carbon-light uppercase tracking-wider">Banner Principal (Plano de Fundo do Topo)</label>
                            
                            <div className="flex items-center space-x-4">
                              <div className="w-32 h-16 rounded-lg overflow-hidden bg-carbon-dark border border-carbon-gray shrink-0">
                                <img src={settingsForm.banner_principal} alt="Banner" className="w-[100%] h-[100%] object-cover" />
                              </div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleSettingsBannerUpload}
                                className="text-xs text-carbon-light"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end pt-3">
                          <button
                            type="submit"
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-brand-red to-red-800 text-white font-bold text-xs uppercase tracking-widest shadow cursor-pointer border border-red-500/10"
                          >
                            <span>Salvar Configurações Gerais</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
