/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserPlus, Sparkles, Upload, Car, AlertCircle, CheckCircle2, Phone, Mail, User, MapPin, AlignLeft, Send, Trash2 } from 'lucide-react';
import { civaDb } from '../lib/supabaseClient';

export default function Filiacao() {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    cidade: 'Imperatriz',
    estado: 'MA',
    modelo_veiculo: '',
    ano_veiculo: '',
    mensagem: ''
  });

  const [vehiclePhoto, setVehiclePhoto] = useState<string>('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Apply phone masking dynamically
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 10) {
      // (99) 99999-9999
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 6) {
      // (99) 9999-9999
      value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    setFormData(prev => ({ ...prev, whatsapp: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Drag & drop file upload parsing
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processPhoto(file);
    }
  };

  const processPhoto = (file: File) => {
    if (file.size > 8 * 1024 * 1024) {
      setValidationError('A foto do veículo deve possuir no máximo 8MB.');
      return;
    }
    setValidationError('');
    setPhotoFile(file);

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      setVehiclePhoto(base64);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processPhoto(file);
    }
  };

  const removePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVehiclePhoto('');
    setPhotoFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Field-level explicit validations
    if (!formData.nome.trim()) {
      setValidationError('Por favor, informe seu nome completo.');
      return;
    }
    if (!formData.whatsapp.trim() || formData.whatsapp.length < 14) {
      setValidationError('Por favor, informe um WhatsApp válido.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setValidationError('Por favor, informe um e-mail válido.');
      return;
    }
    if (!formData.modelo_veiculo.trim()) {
      setValidationError('Por favor, descreva o modelo do seu veículo antigo.');
      return;
    }
    
    const ano = Number(formData.ano_veiculo);
    if (!formData.ano_veiculo || isNaN(ano) || ano < 1880 || ano > 2026) {
      setValidationError('Por favor, informe um ano do veículo válido.');
      return;
    }

    if (!vehiclePhoto) {
      setValidationError('Por favor, insira uma foto do seu veículo clássico.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate/perform data inserts inside Database
      await civaDb.addMember({
        nome: formData.nome,
        whatsapp: formData.whatsapp,
        email: formData.email,
        cidade: formData.cidade,
        estado: formData.estado,
        modelo_veiculo: formData.modelo_veiculo,
        ano_veiculo: ano,
        foto_veiculo: vehiclePhoto, // base64 payload acting as storage uri fallback
        mensagem: formData.mensagem
      });

      setSubmitSuccess(true);
      setFormData({
        nome: '',
        whatsapp: '',
        email: '',
        cidade: 'Imperatriz',
        estado: 'MA',
        modelo_veiculo: '',
        ano_veiculo: '',
        mensagem: ''
      });
      setVehiclePhoto('');
      setPhotoFile(null);
    } catch (err) {
      setValidationError('Ocorreu um erro ao processar sua filiação. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-black font-sans relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center space-y-4 mb-12">
          <span className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-none bg-brand-gold/10 border border-brand-gold/35 text-brand-gold text-xs font-mono font-bold tracking-[0.2em] uppercase">
            <UserPlus className="w-4 h-4 text-brand-gold shrink-0" />
            <span>Associe-se ao Concours</span>
          </span>
          <h1 className="font-serif italic text-3xl sm:text-5xl text-white tracking-wide">
            Ficha de Filiação CIVA
          </h1>
          <p className="text-carbon-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Preencha os dados do proprietário e do bólido clássico. Sua submissão passará pela avaliação técnica do Conselho Deliberativo para homologação integral do brasão e obtenção da carteirinha.
          </p>
          <div className="h-[1px] w-24 bg-brand-gold mx-auto mt-4"></div>
        </div>

        {/* Success Alert Block */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-green-950/25 border border-green-500/30 p-6 rounded-none mb-8 space-y-4 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-none border border-green-500/30 bg-green-500/20 flex items-center justify-center text-green-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif font-bold text-lg text-white uppercase tracking-wider">Ficha Enviada com Sucesso!</h3>
                <p className="text-neutral-300 text-sm max-w-md mx-auto font-sans">
                  Sua proposta de ingresso civil e filiação de veículo foi acolhida por nossa secretaria. Um conselheiro do CIVA entrará em contato via WhatsApp no número informado para os passos subsequentes.
                </p>
              </div>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="mt-2 py-3 px-6 rounded-none bg-black border border-white/10 hover:border-brand-gold hover:bg-brand-gold hover:text-black transition-all text-brand-gold text-xs font-bold tracking-widest uppercase cursor-pointer"
              >
                Preencher Outra Proposta
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Core Form Grid */}
        {!submitSuccess && (
          <form onSubmit={handleSubmit} className="bg-carbon-dark rounded-none border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
            
            {validationError && (
              <div className="p-4 rounded-none bg-red-950/20 border border-red-500/20 text-brand-red-light text-xs sm:text-sm flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 shrink-0 animate-pulse text-brand-red" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Column split - Owners Profile and Car Profile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* SECTION 1: PERSONAL DETAILS */}
              <div className="space-y-6 text-left">
                <h3 className="font-serif italic text-lg text-brand-gold tracking-widest uppercase border-b border-white/5 pb-2 flex items-center">
                  <User className="w-4 h-4 text-brand-gold mr-2" />
                  1. Perfis do Proprietário
                </h3>

                {/* Nome completo */}
                <div className="space-y-1">
                  <label htmlFor="nome" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Nome Completo *</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/60" />
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder="Ex: Carlos Eduardo da Silva"
                      className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email e Whatsapp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="whatsapp" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">WhatsApp *</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/60" />
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handlePhoneChange}
                        placeholder="(99) 99999-9999"
                        className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">E-mail *</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/60" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ex: carlos@email.com"
                        className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Cidade e Estado */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="cidade" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Cidade *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/60" />
                      <input
                        type="text"
                        id="cidade"
                        name="cidade"
                        required
                        value={formData.cidade}
                        onChange={handleInputChange}
                        placeholder="Ex: Imperatriz"
                        className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="estado" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Estado *</label>
                    <select
                      id="estado"
                      name="estado"
                      value={formData.estado}
                      onChange={handleInputChange}
                      className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm px-4 py-3 outline-none transition-all"
                    >
                      <option value="MA">Maranhão (MA)</option>
                      <option value="TO">Tocantins (TO)</option>
                      <option value="PA">Pará (PA)</option>
                      <option value="PI">Piauí (PI)</option>
                      <option value="GO">Goiás (GO)</option>
                      <option value="DF">Distrito Federal (DF)</option>
                      <option value="SP">São Paulo (SP)</option>
                      <option value="RJ">Rio de Janeiro (RJ)</option>
                      <option value="MG">Minas Gerais (MG)</option>
                    </select>
                  </div>
                </div>

                {/* Mensagem Opcional */}
                <div className="space-y-1">
                  <label htmlFor="mensagem" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Comentários Adicionais</label>
                  <div className="relative">
                    <AlignLeft className="absolute left-3.5 top-3 w-4 h-4 text-brand-gold/60" />
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={3}
                      value={formData.mensagem || ''}
                      onChange={handleInputChange}
                      placeholder="Descreva modificações do motor, relevância histórica ou placa preta se houver..."
                      className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all resize-none animate-none"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: VEHICLE CLASSIC DETAILS */}
              <div className="space-y-6 text-left">
                <h3 className="font-serif italic text-lg text-brand-gold tracking-widest uppercase border-b border-white/5 pb-2 flex items-center">
                  <Car className="w-4 h-4 text-brand-gold mr-2" />
                  2. Dados do Veículo
                </h3>

                {/* Modelo do Veiculo */}
                <div className="space-y-1">
                  <label htmlFor="modelo_veiculo" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Modelo do Veículo *</label>
                  <div className="relative">
                    <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold/60" />
                    <input
                      type="text"
                      id="modelo_veiculo"
                      name="modelo_veiculo"
                      required
                      value={formData.modelo_veiculo}
                      onChange={handleInputChange}
                      placeholder="Ex: Chevrolet Opala Comodoro 2.500"
                      className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm pl-11 pr-4 py-3 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Ano do Veiculo */}
                <div className="space-y-1">
                  <label htmlFor="ano_veiculo" className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Ano de Fabricação *</label>
                  <input
                    type="number"
                    id="ano_veiculo"
                    name="ano_veiculo"
                    required
                    min="1880"
                    max="2026"
                    value={formData.ano_veiculo}
                    onChange={handleInputChange}
                    placeholder="Ex: 1978"
                    className="w-full bg-black rounded-none border border-white/10 focus:border-brand-gold focus:ring-0 text-white text-sm px-4 py-3 outline-none transition-all"
                  />
                </div>

                {/* Foto Drag Zone Box */}
                <div className="space-y-2">
                  <label className="block text-xs font-sans text-carbon-light uppercase tracking-widest font-bold">Fotografia do Veículo *</label>
                  
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                    className="relative border border-dashed border-white/20 hover:border-brand-gold/50 rounded-none h-44 flex flex-col items-center justify-center p-4 text-center cursor-pointer bg-black transition-all overflow-hidden"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="foto_uploader"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {vehiclePhoto ? (
                      /* Live visual photo of the vehicle inside slot */
                      <div className="absolute inset-0 w-full h-full group">
                        <img
                          src={vehiclePhoto}
                          alt="Prévias do Veículo"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/55 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                          <button
                            type="button"
                            onClick={removePhoto}
                            className="p-3 bg-brand-red hover:bg-black text-white hover:text-brand-red rounded-none transition-all border border-transparent hover:border-brand-red"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Standard drop placeholder icon */
                      <div className="space-y-3">
                        <div className="mx-auto p-3.5 rounded-none bg-white/5 border border-white/10 w-max text-brand-gold">
                          <Upload className="w-6 h-6" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-white text-xs font-bold block">Arraste a foto ou clique para escolher</span>
                          <span className="text-carbon-light text-[10px] block">Extensões válidas: JPG, PNG, WEBP (Max 8MB)</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Form Footer action submission */}
            <div className="flex justify-end pt-5 border-t border-white/5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-none bg-[#D4AF37] hover:bg-white text-black hover:text-black hover:border-white disabled:bg-neutral-800 disabled:text-neutral-500 font-extrabold tracking-widest text-xs uppercase transition-all duration-300 border border-[#D4AF37] cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.15)]"
                id="filiacao-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-black rounded-full border-t-transparent"></span>
                    <span>Analisando Ficha...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar Proposta de Filiação</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
