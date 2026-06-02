/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, PlayCircle, Eye, Calendar, Clock, AlertCircle, Video } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';
import { ClubVideo } from '../types';

export default function Videos() {
  const [videos, setVideos] = useState<ClubVideo[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await civaDb.getVideos();
        setVideos(data);
      } catch (err) {
        setErrorMsg('Erro ao buscar os vídeos da biblioteca.');
      }
    };
    fetchVideos();
  }, []);

  // Helper inside component to parse youtube ID
  const getYoutubeId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleOpenPlayer = (url: string) => {
    const id = getYoutubeId(url);
    if (id) {
      setActiveVideoId(id);
    } else {
      alert('Link do YouTube inválido ou incompatível.');
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-gradient-to-b from-carbon-black to-carbon-dark font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/35 text-brand-red text-xs font-mono font-bold tracking-[0.2em] uppercase">
            <Video className="w-4 h-4 text-brand-gold" />
            <span>Biblioteca Audiovisual</span>
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-wider">
            CIVA na Tela
          </h1>
          <p className="text-carbon-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Recordações em movimento. Assista aos desfiles, entrevistas oficiais e reportagens que mostram a verdadeira alma nostálgica das nossas joias raras na estrada.
          </p>
          <div className="h-1 w-24 bg-brand-gold mx-auto"></div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-brand-red-light text-sm flex items-center space-x-2 max-w-md mx-auto mb-10">
            <AlertCircle className="w-5 h-5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Video Catalog lists */}
        {videos.length === 0 ? (
          <div className="text-center py-24 bg-carbon-dark/50 rounded-2xl border border-carbon-gray">
            <PlayCircle className="w-12 h-12 text-carbon-light mx-auto mb-4 animate-pulse" />
            <h3 className="font-display font-bold text-white text-lg">Nenhum registro de vídeo no momento</h3>
            <p className="text-carbon-light text-sm mt-1 max-w-sm mx-auto">Insira novos links do YouTube utilizando o menu do painel administrativo</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((vid) => {
              const videoId = getYoutubeId(vid.youtube_url);
              // Fallback default Unsplash placeholder if youtube ID not extracted
              const thumbnailUrl = videoId
                ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800';

              return (
                <motion.div
                  key={vid.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-carbon-dark rounded-2xl border border-carbon-gray hover:border-brand-gold/30 overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Thumbnail container */}
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <img
                      src={thumbnailUrl}
                      alt={vid.titulo}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90 group-hover:brightness-75"
                    />
                    
                    {/* Dark gradient mapping over thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                    {/* Circular dynamic red/gold play icon */}
                    <button
                      onClick={() => handleOpenPlayer(vid.youtube_url)}
                      className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-brand-red hover:bg-brand-red-light flex items-center justify-center border-2 border-white/20 text-white shadow-xl transition-all scale-95 group-hover:scale-100 cursor-pointer"
                    >
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </button>

                    {/* Youtube pill tag */}
                    <div className="absolute bottom-3 left-3 text-[9px] font-mono font-bold tracking-widest uppercase py-1 px-2.5 rounded bg-black/75 text-brand-gold border border-brand-gold/20">
                      YouTube Link
                    </div>
                  </div>

                  {/* Body content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2 text-left">
                      <h3 className="font-display font-semibold text-lg text-white group-hover:text-brand-gold transition-colors line-clamp-2">
                        {vid.titulo}
                      </h3>
                      <p className="text-carbon-light text-sm line-clamp-3 leading-relaxed">
                        {vid.descricao}
                      </p>
                    </div>

                    {/* Card Footer detail */}
                    <div className="flex items-center justify-between pt-4 border-t border-carbon-gray/50 font-mono text-[10px] text-carbon-light uppercase tracking-wider">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                        <span>{new Date(vid.created_at).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex items-center space-x-1 hover:text-white cursor-pointer" onClick={() => handleOpenPlayer(vid.youtube_url)}>
                        <Eye className="w-3.5 h-3.5" />
                        <span>ASSISTIR VÍDEO</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Dynamic Modal Player support with iframe */}
        <AnimatePresence>
          {activeVideoId && (
            <div
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-6"
              onClick={() => setActiveVideoId(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-4xl rounded-2xl overflow-hidden border border-brand-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] bg-carbon-black"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header bar inside modal */}
                <div className="flex items-center justify-between p-4 border-b border-carbon-gray bg-carbon-dark text-white font-mono text-xs uppercase tracking-wider">
                  <span>CIVA Player Oficial</span>
                  <button
                    onClick={() => setActiveVideoId(null)}
                    className="py-1 px-3.5 rounded bg-brand-red text-white hover:bg-brand-red-light font-bold transition-all cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>

                {/* Aspect-ratio iframe box */}
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                    title="CIVA Video Player"
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
