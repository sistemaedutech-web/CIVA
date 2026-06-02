/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Award, Instagram, Facebook, Phone, Mail, MapPin, MessageSquare, ChevronUp } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';
import { SiteConfig } from '../types';

export default function Footer() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const location = useLocation();

  useEffect(() => {
    const loadConfig = async () => {
      const cfg = await civaDb.getConfig();
      setConfig(cfg);
    };
    loadConfig();

    // Re-check periodically
    const interval = setInterval(loadConfig, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-carbon-black border-t border-carbon-gray font-sans relative overflow-hidden">
      {/* Absolute visual carbon background mesh or light red/gold radial spots */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-red/5 rounded-full filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-carbon-gray pb-12">
          {/* Logo & Manifesto */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-3 group w-max">
              <div className="w-10 h-10 border-2 border-brand-gold flex items-center justify-center rotate-45 transform transition-transform duration-300 group-hover:rotate-90 shrink-0">
                <span className="-rotate-45 block font-display text-[10px] font-bold tracking-tighter text-brand-gold">CIVA</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-[0.2em] text-white">CIVA</span>
                <span className="text-[8px] tracking-[0.25em] text-brand-gold font-bold uppercase mt-0.5">Clube de Veículos Antigos</span>
              </div>
            </Link>
            <p className="text-carbon-light text-sm leading-relaxed max-w-xs mt-2">
              Preservando a história sobre rodas, unindo gerações com elegância, nostalgia e a paixão imutável pelo antigomobilismo no Maranhão.
            </p>
            {/* Social Network Actions */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={config?.instagram_url || 'https://instagram.com/civa.imperatriz'}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-none bg-black/40 hover:bg-brand-gold border border-white/10 hover:border-brand-gold text-carbon-light hover:text-black transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={config?.facebook_url || 'https://facebook.com/civa.imperatriz'}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-none bg-black/40 hover:bg-brand-gold border border-white/10 hover:border-brand-gold text-carbon-light hover:text-black transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${config?.whatsapp_contato || '5599984321234'}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-none bg-black/40 hover:bg-brand-gold border border-white/10 hover:border-brand-gold text-carbon-light hover:text-black transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="font-display text-white font-semibold tracking-[0.25em] text-xs uppercase border-l-2 border-brand-gold pl-4 mb-6">
              Navegação
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-carbon-light hover:text-brand-gold transition-colors">Início</Link>
              </li>
              <li>
                <Link to="/#historia" onClick={() => {
                  setTimeout(() => {
                    document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }} className="text-carbon-light hover:text-brand-gold transition-colors">Nossa História</Link>
              </li>
              <li>
                <Link to="/galeria" className="text-carbon-light hover:text-brand-gold transition-colors">Galeria de Carros</Link>
              </li>
              <li>
                <Link to="/videos" className="text-carbon-light hover:text-brand-gold transition-colors">Vídeos do Clube</Link>
              </li>
              <li>
                <Link to="/agenda" className="text-carbon-light hover:text-brand-gold transition-colors">Agenda de Encontros</Link>
              </li>
              <li>
                <Link to="/filiacao" className="text-brand-gold font-medium hover:text-white transition-colors">Filie-se ao Clube</Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-white font-semibold tracking-[0.25em] text-xs uppercase border-l-2 border-brand-gold pl-4 mb-6">
              Sede & Contatos
            </h4>
            <ul className="space-y-4 text-sm text-carbon-light">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>{config?.endereco || 'Av. Beira Rio, S/N - Centro, Imperatriz - MA'}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>{config?.telefone_contato || '(99) 98432-1234'}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <a href={`mailto:${config?.email_contato || 'contato@civa.com.br'}`} className="hover:text-brand-gold transition-colors">
                  {config?.email_contato || 'contato@civa.com.br'}
                </a>
              </li>
            </ul>

            {/* Quick action button */}
            <div className="mt-6 flex">
              <Link
                to="/filiacao"
                className="inline-flex items-center space-x-2 px-6 py-3 border border-brand-gold text-brand-gold text-[10px] uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all duration-300 rounded-none bg-black/40 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                id="footer-join-btn"
              >
                <span>Fazer Parte da História</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer bottom details & back-to-top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] font-mono text-carbon-light tracking-wide">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <span>© {currentYear} CIVA — Clube Imperatrizense de Veículos Antigos. Todos os direitos reservados.</span>
            <span className="block mt-1 sm:inline sm:ml-4 text-brand-gold/70">CNPJ Provisório / Associação Oficial Preservada.</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-brand-gold">Imperatriz - Maranhão</span>
            <button
              onClick={scrollToTop}
              title="Voltar ao início"
              className="p-2.5 rounded-none bg-black border border-white/10 hover:border-brand-gold hover:bg-brand-gold hover:text-black text-carbon-light transition-all cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
