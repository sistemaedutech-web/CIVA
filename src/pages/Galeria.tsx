/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Filter, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, X, Sparkles, AlertCircle } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';
import { GalleryItem } from '../types';

export default function Galeria() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const data = await civaDb.getGallery();
        setItems(data);
      } catch (err) {
        setErrorMsg('Não foi possível carregar a galeria.');
      }
    };
    fetchGallery();
  }, []);

  const categories = [
    { value: 'todos', label: 'Todos' },
    { value: 'encontros', label: 'Encontros' },
    { value: 'exposições', label: 'Exposições' },
    { value: 'carros raros', label: 'Carros Raros' },
    { value: 'eventos', label: 'Eventos' },
    { value: 'bastidores', label: 'Bastidores' }
  ];

  const filteredItems = selectedCategory === 'todos'
    ? items
    : items.filter(item => item.categoria === selectedCategory);

  const handleOpenLightbox = (indexInFiltered: number) => {
    // Find the real index of the filtered item in the overall items list
    const filteredItem = filteredItems[indexInFiltered];
    const overallIndex = items.findIndex(item => item.id === filteredItem.id);
    setLightboxIndex(overallIndex >= 0 ? overallIndex : null);
    setZoomScale(1);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    setZoomScale(1);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIdx = lightboxIndex === 0 ? items.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIdx);
    setZoomScale(1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIdx = lightboxIndex === items.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIdx);
    setZoomScale(1);
  };

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => prev === 1 ? 1.6 : 1);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gradient-to-b from-carbon-black to-carbon-dark font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Intro */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1 px-3 py-1 rounded bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-mono font-bold tracking-[0.2em] uppercase">
            <ImageIcon className="w-3.5 h-3.5 text-brand-gold mr-1" />
            <span>Galeria de Conservação</span>
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-wider">
            Acervo Artístico CIVA
          </h1>
          <p className="text-carbon-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Navegue pelos detalhes mecânicos, curvas aerodinâmicas e cores majestosas dos nossos encontros. Um painel vivo de preservação histórica em Imperatriz.
          </p>
          <div className="h-1 w-24 bg-brand-gold mx-auto"></div>
        </div>

        {/* Categories Menu Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-4 border-b border-carbon-gray/30">
          <div className="flex items-center text-xs font-mono text-brand-gold uppercase tracking-wider mr-2">
            <Filter className="w-4 h-4 mr-1.5" />
            Filtrar:
          </div>
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedCategory(c.value)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === c.value
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
                  : 'bg-carbon-dark text-carbon-light border border-carbon-gray/40 hover:text-white hover:border-brand-gold/40'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-brand-red-light text-sm flex items-center space-x-2 max-w-md mx-auto mb-10">
            <AlertCircle className="w-5 h-5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Gallery Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 bg-carbon-dark/50 rounded-2xl border border-carbon-gray">
            <ImageIcon className="w-12 h-12 text-carbon-light mx-auto mb-4 animate-pulse" />
            <h3 className="font-display font-bold text-white text-lg">Nenhum veículo encontrado nesta seção</h3>
            <p className="text-carbon-light text-sm mt-1 max-w-sm mx-auto">Adicione fotos a esta categoria através da área administrativa segura</p>
          </div>
        ) : (
          <div className="masonry-grid">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layoutId={`gallery-item-${item.id}`}
                onClick={() => handleOpenLightbox(idx)}
                className="relative overflow-hidden rounded-2xl bg-carbon-dark border border-carbon-gray group cursor-pointer shadow-md hover:border-brand-gold/40 transition-all duration-300 transform hover:-translate-y-1 h-[270px]"
              >
                {/* Widescreen visual preview */}
                <img
                  src={item.imagem}
                  alt={item.descricao}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Cover hovering overlay with zoom button and categories label */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <span className="text-[10px] bg-brand-gold/20 text-brand-gold border border-brand-gold/40 font-mono px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
                      {item.categoria}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-white text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {item.descricao}
                    </p>
                    <div className="flex items-center text-[10px] text-brand-gold font-mono tracking-wider">
                      <ZoomIn className="w-3.5 h-3.5 mr-1" />
                      <span>AMPLIAR DETALHADO</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Dynamic Lightbox with AnimatePresence support */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div
              className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between pt-16 pb-6 px-4 touch-none lightbox-overlay"
              onClick={handleCloseLightbox}
            >
              {/* Header inside lightbox */}
              <div className="flex items-center justify-between w-full max-w-7xl mx-auto border-b border-white/10 pb-4 z-50">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                    Acervo CIVA — {items[lightboxIndex].categoria}
                  </span>
                  <span className="text-white/40 text-xs mt-0.5">
                    Imagem {lightboxIndex + 1} de {items.length}
                  </span>
                </div>

                {/* Floating tool items */}
                <div className="flex items-center space-x-3 text-white">
                  <button
                    onClick={toggleZoom}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 text-brand-gold border border-white/10 transition-colors"
                    title="Alternar Zoom"
                  >
                    {zoomScale === 1 ? <ZoomIn className="w-5 h-5" /> : <ZoomOut className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={handleCloseLightbox}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Central Area: Image display + Navigation Arrows */}
              <div className="relative flex-1 flex items-center justify-center max-w-7xl mx-auto w-full group">
                
                {/* Left Navigation trigger */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-4 z-50 p-3 rounded-full bg-black/50 border border-white/10 text-white hover:bg-brand-red transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Core Image rendering */}
                <div className="overflow-hidden max-h-[60vh] max-w-[90vw] flex items-center justify-center rounded-xl bg-carbon-black border border-white/5 shadow-2xl relative select-none">
                  <motion.img
                    src={items[lightboxIndex].imagem ?? ''}
                    alt={items[lightboxIndex].descricao ?? 'CIVA Image'}
                    key={lightboxIndex}
                    animate={{ scale: zoomScale }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomScale(prev => prev === 1 ? 1.6 : 1);
                    }}
                    className="object-contain max-h-[60vh] rounded-lg cursor-zoom-in"
                  />
                </div>

                {/* Right Navigation trigger */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-4 z-50 p-3 rounded-full bg-black/50 border border-white/10 text-white hover:bg-brand-red transition-all cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom text panel */}
              <div className="w-full max-w-3xl mx-auto text-center border-t border-white/10 pt-4 z-50">
                <p className="text-white text-sm sm:text-base leading-relaxed bg-black/40 py-2.5 px-4 rounded-xl border border-white/5 inline-block">
                  {items[lightboxIndex].descricao}
                </p>
                <span className="block text-[10px] font-mono text-carbon-light mt-3">
                  Pressione as setas laterais para trocar d'imagem, ou toque na foto para alternar o zoom ampliado de inspeção.
                </span>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
