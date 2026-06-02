/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Award, Car, Calendar, Image, PlaySquare, UserPlus, ShieldAlert, LogOut } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Check if admin is logged in
    const checkUser = async () => {
      const user = await civaDb.getCurrentUser();
      setIsAdmin(!!user);
    };
    checkUser();

    // Recheck on route change or storage changes
    const interval = setInterval(checkUser, 1500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, [location]);

  const handleLogout = async () => {
    await civaDb.logout();
    setIsAdmin(false);
    navigate('/');
  };

  const handleNavClick = (anchorId: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + anchorId);
    } else {
      const el = document.getElementById(anchorId.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const menuItems = [
    { label: 'Início', path: '/' },
    { label: 'História', path: '#historia', isAnchor: true },
    { label: 'Galeria', path: '/galeria' },
    { label: 'Vídeos', path: '/videos' },
    { label: 'Agenda', path: '/agenda' },
    { label: 'Filie-se', path: '/filiacao', isCta: true }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-carbon-black/95 backdrop-blur-md py-3 border-b border-carbon-gray shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 border-2 border-brand-gold flex items-center justify-center rotate-45 transform transition-transform duration-500 group-hover:rotate-90 shrink-0">
                <span className="-rotate-45 block font-display text-[10px] font-bold tracking-tighter text-brand-gold">CIVA</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-[0.2em] text-white leading-none">
                  CIVA
                </span>
                <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.25em] text-brand-gold font-bold uppercase mt-0.5">
                  Clube de Veículos Antigos
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => {
                const isActive = item.isAnchor
                  ? location.pathname === '/' && location.hash === item.path
                  : location.pathname === item.path;

                if (item.isAnchor) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item.path)}
                      className="font-sans text-[11px] uppercase tracking-[0.2em] font-medium text-carbon-light hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  );
                }

                if (item.isCta) {
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      className="px-6 py-2 border border-brand-gold text-brand-gold text-[10px] uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all duration-300 rounded-none ml-2"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`font-sans text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-200 ${
                      isActive ? 'text-brand-gold' : 'text-carbon-light hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Admin Panel Direct Link */}
              <Link
                to="/admin"
                className={`flex items-center space-x-1.5 px-4 py-2 border text-[10px] uppercase tracking-widest transition-all duration-300 rounded-none ${
                  location.pathname === '/admin'
                    ? 'bg-brand-gold text-black border-brand-gold'
                    : 'bg-black/40 text-brand-gold border-brand-gold/30 hover:bg-brand-gold hover:text-black hover:border-brand-gold'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Painel' : 'Portal Admin'}</span>
              </Link>

              {isAdmin && (
                <button
                  onClick={handleLogout}
                  title="Sair do Administrador"
                  className="p-1.5 rounded-md bg-carbon-gray hover:bg-brand-red hover:text-white text-carbon-light transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </nav>

            {/* Mobile Navigation Button */}
            <div className="flex lg:hidden items-center space-x-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="p-2 rounded-lg bg-brand-gold/10 text-brand-gold border border-brand-gold/30"
                >
                  <ShieldAlert className="w-5 h-5" />
                </Link>
              )}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-carbon-dark hover:bg-carbon-gray border border-carbon-gray text-ice-white transition-all cursor-pointer"
                id="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md lg:hidden transition-all duration-300"
        ></div>
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-80 bg-carbon-black border-l border-carbon-gray p-6 flex flex-col justify-between transform transition-transform duration-500 ease-out lg:hidden h-full shadow-[20px_0_40px_rgba(0,0,0,0.8)] ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          {/* Drawer Brand */}
          <div className="flex items-center justify-between border-b border-carbon-gray pb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border border-brand-gold flex items-center justify-center rotate-45 shrink-0">
                <span className="-rotate-45 block font-display text-[8px] font-bold tracking-tighter text-brand-gold">CIVA</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-md text-white leading-none">CIVA</span>
                <span className="text-[8px] font-sans tracking-[0.2em] text-brand-gold font-bold uppercase mt-0.5">Veículos Antigos</span>
              </div>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1.5 rounded-none bg-carbon-gray text-carbon-light hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col space-y-3 mt-8">
            {menuItems.map((item) => {
              if (item.isAnchor) {
                return (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.path)}
                    className="flex items-center space-x-3 py-3 px-4 rounded-none bg-carbon-dark/30 hover:bg-carbon-dark/80 text-left text-[11px] uppercase tracking-widest font-medium text-ice-white border border-white/5 transition-all cursor-pointer"
                  >
                    <Car className="w-4 h-4 text-brand-gold" />
                    <span>{item.label}</span>
                  </button>
                );
              }

              if (item.isCta) {
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 py-3.5 px-4 rounded-none bg-black border border-brand-gold text-brand-gold text-center font-bold tracking-[0.2em] uppercase transition-all duration-300 text-[11px]"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              // Normal mobile item
              let icon = <Car className="w-4 h-4 text-brand-gold" />;
              if (item.path === '/galeria') icon = <Image className="w-4 h-4 text-brand-gold" />;
              if (item.path === '/videos') icon = <PlaySquare className="w-4 h-4 text-brand-gold" />;
              if (item.path === '/agenda') icon = <Calendar className="w-4 h-4 text-brand-gold" />;

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 py-3 px-4 rounded-none border transition-all text-[11px] uppercase tracking-widest font-medium ${
                    location.pathname === item.path
                      ? 'bg-carbon-gray text-brand-gold border-brand-gold/40'
                      : 'bg-carbon-dark/30 hover:bg-carbon-dark/80 text-ice-white border-white/5'
                  }`}
                >
                  {icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="h-[1px] bg-carbon-gray my-4"></div>

            <Link
              to="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 py-3 px-4 rounded-none border transition-all text-[11px] uppercase tracking-widest font-medium ${
                location.pathname === '/admin'
                  ? 'bg-brand-gold text-black border-brand-gold'
                  : 'bg-carbon-dark/30 text-brand-gold border-brand-gold/20 hover:bg-carbon-dark/80'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-brand-gold" />
              <span>{isAdmin ? 'Painel Administrativo' : 'Acesso Administrador'}</span>
            </Link>
          </nav>
        </div>

        {/* Footer info in Sidebar */}
        <div className="border-t border-carbon-gray pt-6 mt-auto">
          {isAdmin ? (
            <button
              onClick={handleLogout}
              className="flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl bg-carbon-gray hover:bg-brand-red text-white font-medium transition-all cursor-pointer text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span>Fazer Logout</span>
            </button>
          ) : (
            <div className="text-center">
              <span className="text-[10px] font-mono text-carbon-light block">© 2026 CIVA - Imperatriz</span>
              <span className="text-[9px] text-brand-gold block mt-1 tracking-widest font-bold uppercase">Clube de Alto Padrão</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
