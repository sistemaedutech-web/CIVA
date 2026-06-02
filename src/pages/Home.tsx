/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Flag, Users, Calendar, Trophy, ArrowRight, Compass, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';
import { civaDb, INITIAL_SITE_CONFIG } from '../lib/supabaseClient';
import { SiteConfig, ClubEvent } from '../types';

export default function Home() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [featuredEvent, setFeaturedEvent] = useState<ClubEvent | null>(null);

  useEffect(() => {
    const loadHomeData = async () => {
      const cfg = await civaDb.getConfig();
      setConfig(cfg);

      const evs = await civaDb.getEvents();
      const featured = evs.find(e => e.destaque) || evs[0];
      setFeaturedEvent(featured);
    };
    loadHomeData();
  }, []);

  const handleLearnMore = () => {
    const el = document.getElementById('historia');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const timelineEvents = [
    {
      year: '2013',
      title: 'A Centelha Inicial',
      sub: 'Fundado por Ian Cardoso',
      desc: 'Um punhado de entusiastas de Imperatriz decidiu iniciar encontros informais regulares aos domingos na Praça da Cultura para exibir carros que marcaram gerações.',
      icon: Compass
    },
    {
      year: '2016',
      title: 'Oficialização Legislativa',
      sub: 'Crescimento e Estatutos',
      desc: 'Devido ao grande acúmulo de colecionadores e público, o clube redige seu primeiro estatuto social interno e oficializa seu CNPJ como associação cultural sem fins lucrativos.',
      icon: Flag
    },
    {
      year: '2020',
      title: 'Placa Preta de Colecionador',
      sub: 'Certificação de Originalidade',
      desc: 'O CIVA torna-se entidade credenciada para avaliar veículos sob rigorosas vistorias regulamentares, possibilitando a filiados a obtenção da renomada Placa Preta.',
      icon: ShieldCheck
    },
    {
      year: '2026',
      title: 'Sede e Legado Cultural',
      sub: 'Clube de Alto Padrão consolidado',
      desc: 'Com mais de 160 carros de altíssimo nível cadastrados, o CIVA consagra-se como marco do turismo, da cultura e do lazer técnico no Sul do Maranhão.',
      icon: Award
    }
  ];

  const highlights = [
    { icon: Users, label: 'Filiados Ativos', count: '90+', color: 'text-brand-gold' },
    { icon: Trophy, label: 'Carros com Placa Preta', count: '45+', color: 'text-brand-red' },
    { icon: Calendar, label: 'Eventos Realizados', count: '130+', color: 'text-brand-gold' },
    { icon: Award, label: 'Troféus de Destaque', count: '28', color: 'text-brand-red' }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Background Image Parallax with Dark Vignette Overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src={config?.banner_principal || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1920'}
            alt="CIVA Classic Background"
            className="w-full h-full object-cover scale-105 filter brightness-[0.35] contrast-[1.1]"
          />
          {/* Complex Gradient overlay for top transparent navigation blend and bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-black via-transparent to-carbon-black/60 pointer-events-none"></div>
          {/* Radial side vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(14,14,16,0.95))] pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            {/* Elegant Sub-Header */}
            <span className="inline-flex items-center space-x-2 px-5 py-1.5 rounded-none bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[10px] sm:text-xs font-mono font-bold tracking-[0.4em] uppercase max-w-max mx-auto shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>EST. 2013 • IMPERATRIZ</span>
            </span>

            {/* Main Bold Title */}
            <h1 className="font-serif italic text-3xl sm:text-5xl lg:text-7xl tracking-wide text-white max-w-5xl mx-auto leading-[1.1] pt-2">
              Clube Imperatrizense de <span className="text-brand-gold not-italic font-sans font-bold tracking-widest uppercase block text-2xl sm:text-4xl lg:text-5xl mt-3">Veículos Antigos</span>
            </h1>

            {/* Subheading */}
            <p className="font-sans text-neutral-400 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed border-t border-white/10 pt-4 px-4">
              Preservando a história mecânica sobre rodas. O CIVA é o refúgio para aqueles que entendem que um carro clássico não é apenas transporte, mas um legacy de engenharia e arte.
            </p>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 max-w-md mx-auto sm:max-w-none">
              <Link
                to="/filiacao"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-none bg-brand-gold text-black hover:bg-white hover:text-black text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                id="hero-join-cta"
              >
                <span>Filie-se ao Clube</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={handleLearnMore}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-none bg-white/5 border border-white/10 text-white hover:bg-white/10 text-xs font-bold tracking-widest uppercase transition-all duration-300"
                id="hero-learn-cta"
              >
                <BookOpen className="w-4 h-4 text-brand-gold" />
                <span>Nossa História</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hero Bottom Status / Stats Bar */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-carbon-black to-transparent py-4 border-b border-carbon-gray/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] font-mono text-carbon-light tracking-[0.2em]">
              📍 SEDE EXCLUSIVA EM IMPERATRIZ - MA // FUNDADO EM 2013
            </span>
          </div>
        </div>
      </section>

      {/* 2. SUMMARY HIGHLIGHTS (BENTO STATS) */}
      <section className="bg-black py-16 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="bg-carbon-dark p-6 rounded-none border border-white/5 hover:border-brand-gold/30 transition-all text-center group shadow-md"
                >
                  <div className="mx-auto p-3.5 rounded-none bg-black w-max border border-white/5 group-hover:border-brand-gold/20 group-hover:scale-105 transition-all">
                    <IconComp className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="font-serif font-bold text-2xl sm:text-4xl text-white mt-4 tracking-tight">
                    {item.count}
                  </h3>
                  <p className="text-carbon-light text-[10px] font-medium mt-2 uppercase tracking-[0.2em] leading-tight">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INSTITUTIONAL HISTORY SECTION */}
      <section id="historia" className="bg-carbon-black py-24 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
            
            {/* Left Column: Story Card */}
            <div className="lg:col-span-12 lg:mb-4">
              <span className="text-brand-gold font-sans text-xs font-bold tracking-[0.3em] uppercase block">
                Patrimônio Histórico
              </span>
              <h2 className="font-serif italic text-3xl sm:text-5xl text-white tracking-tight leading-tight mt-2 max-w-4xl">
                Nossa Trajetória & Preservação Estética
              </h2>
              <div className="h-[1px] w-24 bg-brand-gold mt-4 mb-4"></div>
            </div>

            {/* Left Column: Story paragraphs and Quote */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4 text-carbon-light text-sm sm:text-base leading-relaxed">
                <p>
                  {config?.historia_principal || INITIAL_SITE_CONFIG.historia_principal}
                </p>
                <p>
                  {config?.historia_fundador || INITIAL_SITE_CONFIG.historia_fundador}
                </p>
              </div>

              {/* Founder quote */}
              <div className="bg-carbon-dark p-6 rounded-none border border-white/5 border-l-2 border-l-brand-gold relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 text-brand-gold/5 font-serif italic text-8xl font-black select-none pointer-events-none">
                  “
                </div>
                <p className="font-sans italic text-neutral-300 text-sm relative z-10 font-medium">
                  "Um clássico não é medido apenas por suas peças brilhantes, mas por todas as recordações que ele resgata."
                </p>
                <span className="block mt-3 font-sans text-[10px] text-brand-gold font-bold uppercase tracking-widest">
                  — IAN CARDOSO, FUNDADOR DE HONRA
                </span>
              </div>
            </div>

            {/* Right Column: Timeline Visuals */}
            <div className="lg:col-span-7 relative">
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1px] bg-white/10"></div>

              <div className="space-y-12">
                {timelineEvents.map((t, idx) => {
                  const Icon = t.icon;
                  const isEven = idx % 2 === 0;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className={`relative flex items-start sm:items-center ${
                        isEven ? 'sm:flex-row-reverse' : 'sm:flex-row'
                      }`}
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-4 sm:left-1/2 -translate-x-[11px] p-1.5 rounded-none rotate-45 bg-black border-2 border-brand-gold z-10 shadow-[0_0_12px_rgba(212,175,55,0.15)]">
                        <Icon className="w-3.5 h-3.5 text-brand-gold -rotate-45" />
                      </div>

                      {/* Timeline Content Block */}
                      <div className="w-full pl-10 sm:pl-0 sm:w-[46%]">
                        <div className={`bg-carbon-dark p-5 rounded-none border border-white/5 hover:border-brand-gold/20 transition-all ${
                          isEven ? 'sm:text-right' : 'sm:text-left'
                        }`}>
                          <span className="inline-block text-brand-gold font-serif text-lg font-bold tracking-widest mb-1">
                            {t.year}
                          </span>
                          <h4 className="font-serif font-bold text-md text-white tracking-wide uppercase">
                            {t.title}
                          </h4>
                          <span className="block text-[9px] font-sans text-brand-gold uppercase tracking-[0.2em] mb-2 font-bold">
                            {t.sub}
                          </span>
                          <p className="text-carbon-light text-xs sm:text-sm leading-relaxed">
                            {t.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED EVENT SNEAK-PEEK (IF EXISTS) */}
      {featuredEvent && (
        <section className="bg-carbon-dark py-16 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-black/50 rounded-none border border-white/10 overflow-hidden shadow-xl flex flex-col lg:flex-row items-stretch">
              
              <div className="lg:w-1/2 relative h-64 lg:h-auto min-h-[300px]">
                <img
                  src={featuredEvent.imagem}
                  alt={featuredEvent.titulo}
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute top-4 left-4 py-1.5 px-3 rounded-none bg-brand-red text-white text-[10px] font-mono tracking-widest uppercase font-bold">
                  Destaque da Temporada
                </div>
              </div>

              <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center space-y-4">
                <span className="text-brand-gold font-sans text-xs font-semibold uppercase tracking-[0.2em] block">
                  Próximo Grande Evento
                </span>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-white tracking-wide">
                  {featuredEvent.titulo}
                </h3>
                <p className="text-carbon-light text-sm sm:text-base leading-relaxed">
                  {featuredEvent.descricao}
                </p>
                
                <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-4 font-mono text-xs text-carbon-light">
                  <div>
                    <span className="block text-brand-gold font-sans uppercase font-bold tracking-wider mb-0.5">DATA:</span>
                    <span>{new Date(featuredEvent.data).toLocaleDateString('pt-BR')} (às {featuredEvent.horario})</span>
                  </div>
                  <div>
                    <span className="block text-brand-gold font-sans uppercase font-bold tracking-wider mb-0.5">SEDE / LOCAL:</span>
                    <span>{featuredEvent.local}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/agenda"
                    className="inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-widest bg-brand-gold text-black hover:bg-white transition-all px-6 py-4 rounded-none border border-brand-gold hover:border-white"
                  >
                    <span>Ver Detalhes do Evento</span>
                  </Link>
                  <a
                    href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                      featuredEvent.titulo
                    )}&dates=${featuredEvent.data.replace(/-/g, '')}T${featuredEvent.horario.replace(':', '')}00Z&details=${encodeURIComponent(
                      featuredEvent.descricao
                    )}&location=${encodeURIComponent(featuredEvent.local)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-widest bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white px-6 py-4 rounded-none border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                  >
                    <span>Adicionar ao Calendário</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 5. PASSIONATE MANIFESTO CORNER */}
      <section className="bg-black py-20 relative overflow-hidden border-b border-white/5">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="w-10 h-10 border border-brand-gold flex items-center justify-center rotate-45 mx-auto shrink-0 mb-4 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <span className="-rotate-45 block font-display text-[9px] font-bold tracking-tighter text-brand-gold">CIVA</span>
          </div>
          <h2 className="font-serif italic text-3xl sm:text-5xl text-white tracking-wide leading-tight max-w-3xl mx-auto">
            Cultivar a História é o Nosso Combustível
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
            Se você possui um carro antigo ou admira as lendárias criações que moldaram a alma das rodovias, junte-se ao CIVA. Desfrute de encontros reservados, vistorias técnicas regulamentares de Placa Preta e uma comunidade calorosa de colecionadores.
          </p>
          <div className="pt-4">
            <Link
              to="/filiacao"
              className="inline-flex items-center space-x-3 px-8 py-4 rounded-none bg-brand-gold hover:bg-white text-black hover:text-black font-extrabold tracking-widest text-xs uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
              id="manifesto-cta-btn"
            >
              <span>Solicitar Filiação Familiar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
