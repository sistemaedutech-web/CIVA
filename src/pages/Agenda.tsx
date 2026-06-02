/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, ExternalLink, CalendarPlus, CheckCircle, Flame, AlertCircle } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';
import { ClubEvent } from '../types';

export default function Agenda() {
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await civaDb.getEvents();
        setEvents(data);
        if (data.length > 0) {
          const featured = data.find(e => e.destaque) || data[0];
          setSelectedEvent(featured);
        }
      } catch (err) {
        setErrorMsg('Não foi possível carregar a agenda de eventos.');
      }
    };
    fetchEvents();
  }, []);

  const getStatus = (eventDate: string) => {
    const today = new Date().toISOString().split('T')[0];
    if (eventDate === today) return { label: 'Hoje', color: 'bg-brand-red text-white' };
    if (eventDate < today) return { label: 'Concluído', color: 'bg-green-950/40 text-green-400 border-green-500/20' };
    return { label: 'Confirmado', color: 'bg-brand-gold/20 text-brand-gold border-brand-gold/30' };
  };

  // Generate dynamic google calendar link
  const generateGoogleCalendarUrl = (ev: ClubEvent) => {
    const startIso = ev.data.replace(/-/g, '') + 'T' + ev.horario.replace(':', '') + '00Z';
    // assume 3 hours duration
    const endHour = String(Number(ev.horario.split(':')[0]) + 3).padStart(2, '0');
    const endIso = ev.data.replace(/-/g, '') + 'T' + endHour + ev.horario.split(':')[1] + '00Z';
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.titulo)}&dates=${startIso}/${endIso}&details=${encodeURIComponent(ev.descricao)}&location=${encodeURIComponent(ev.local)}`;
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gradient-to-b from-carbon-black to-carbon-dark font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/35 text-brand-red text-xs font-mono font-bold tracking-[0.2em] uppercase">
            <Calendar className="w-4 h-4 text-brand-gold" />
            <span>Calendário Oficial</span>
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-wider">
            Agenda de Encontros CIVA
          </h1>
          <p className="text-carbon-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Cronograma de exposições públicas, passeios organizados e fóruns técnicos. Programe sua presença em nossos eventos de atmosfera vintage premium.
          </p>
          <div className="h-1 w-24 bg-brand-gold mx-auto"></div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-brand-red-light text-sm flex items-center space-x-2 max-w-sm mb-10 mx-auto">
            <AlertCircle className="w-5 h-5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Panel: Events List (Grid style cards) */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-display font-bold text-xl text-white tracking-widest uppercase border-b border-carbon-gray pb-3 text-left">
              Próximas Atividades
            </h2>

            {events.length === 0 ? (
              <div className="text-center py-20 bg-carbon-dark/30 rounded-2xl border border-carbon-gray">
                <Calendar className="w-12 h-12 text-carbon-light mx-auto mb-3 animate-pulse" />
                <h3 className="font-display font-bold text-white text-md">Sem eventos confirmados</h3>
                <p className="text-carbon-light text-sm mt-1">Nenhum evento agendado neste trimestre. Volte mais tarde!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {events.map((ev) => {
                  const status = getStatus(ev.data);
                  const isSelected = selectedEvent?.id === ev.id;

                  return (
                    <motion.div
                      key={ev.id}
                      onClick={() => setSelectedEvent(ev)}
                      className={`p-5 sm:p-6 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start ${
                        isSelected
                          ? 'bg-gradient-to-br from-carbon-dark to-carbon-black border-brand-red shadow-[0_4px_15px_rgba(185,28,28,0.15)] ring-1 ring-brand-red/35'
                          : 'bg-carbon-dark/50 border-carbon-gray hover:border-brand-gold/30 hover:bg-carbon-dark'
                      }`}
                    >
                      {/* Event Capa Image */}
                      <div className="w-full sm:w-44 h-28 shrink-0 rounded-xl overflow-hidden bg-black border border-carbon-gray">
                        <img
                          src={ev.imagem}
                          alt={ev.titulo}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>

                      {/* Info container */}
                      <div className="flex-1 space-y-2 text-left">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold tracking-widest uppercase py-1 px-2.5 rounded border ${status.color}`}>
                            {status.label}
                          </span>
                          {ev.destaque && (
                            <span className="flex items-center text-[10px] font-mono text-brand-red bg-brand-red/10 border border-brand-red/20 px-2 py-0.5 rounded font-bold uppercase tracking-widest">
                              <Flame className="w-3 h-3 mr-1 text-brand-gold shrink-0" />
                              Evento Destaque
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-gold transition-colors">
                          {ev.titulo}
                        </h3>

                        <p className="text-carbon-light text-sm line-clamp-2 leading-relaxed">
                          {ev.descricao}
                        </p>

                        {/* Location / Clock details */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 text-xs font-mono text-carbon-light">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3.5 h-3.5 text-brand-gold" />
                            <span>{new Date(ev.data).toLocaleDateString('pt-BR')} às {ev.horario}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                            <span>{ev.local}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Panel: Active event expanded details */}
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-xl text-white tracking-widest uppercase border-b border-carbon-gray pb-3 text-left">
              Ficha do Evento
            </h2>

            {selectedEvent ? (
              <div className="bg-carbon-dark rounded-3xl border border-carbon-gray overflow-hidden mt-6 shadow-xl sticky top-28 self-start">
                {/* Widescreen cover */}
                <div className="h-44 bg-black relative">
                  <img
                    src={selectedEvent.imagem}
                    alt={selectedEvent.titulo}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-dark to-transparent"></div>
                </div>

                <div className="p-6 space-y-6 text-left">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.2em] font-bold">
                      Detalhes Completos
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-white leading-tight uppercase">
                      {selectedEvent.titulo}
                    </h3>
                  </div>

                  <p className="text-carbon-light text-sm leading-relaxed whitespace-pre-line border-t border-carbon-gray pt-4">
                    {selectedEvent.descricao}
                  </p>

                  <div className="space-y-3.5 pt-4 border-t border-carbon-gray font-mono text-xs text-neutral-300">
                    <div className="flex items-start space-x-2">
                      <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-brand-gold block text-[10px] uppercase font-bold tracking-wider">Agenda</span>
                        <span>{new Date(selectedEvent.data).toLocaleDateString('pt-BR')} (Sábado/Domingo)</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-brand-gold block text-[10px] uppercase font-bold tracking-wider">Horário de Início</span>
                        <span>{selectedEvent.horario}h</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-brand-gold block text-[10px] uppercase font-bold tracking-wider">Localidade</span>
                        <span>{selectedEvent.local}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col gap-3">
                    <a
                      href={generateGoogleCalendarUrl(selectedEvent)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center space-x-2.5 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-red to-red-800 text-white font-bold tracking-wider text-xs uppercase shadow-md hover:shadow-brand-red/20 border border-red-500/20 cursor-pointer"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>Salvar no Google Agenda</span>
                    </a>
                    
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(selectedEvent.local)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl bg-carbon-black hover:bg-carbon-gray border border-carbon-gray text-carbon-light hover:text-white font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Como Chegar no Local</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 bg-carbon-dark/20 text-carbon-light rounded-2xl border border-carbon-gray/50 mt-6 select-none">
                Selecione um evento da agenda à esquerda para visualizar sua ficha descritiva completa.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
