"use client";
import React from 'react';
import { motion } from "framer-motion";
import { 
  CheckCircle2, Monitor, Target, Zap, 
  Layout, Rocket, Smartphone, ChevronDown, 
  MousePointer2, Users, Star, TrendingUp, Search
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

// COMPONENTE: EXPLICADOR DE SECCIONES (Diseñado para Tablet)
const SectionDetail = ({ title, why, what, icon, color }) => (
  <div className={`p-6 bg-white/[0.02] border-l-4 ${color} rounded-r-2xl mb-6 shadow-xl`}>
    <div className="flex items-center gap-3 mb-3">
      <div className={`${color.replace('border', 'text')} bg-white/5 p-2 rounded-lg`}>
        {icon}
      </div>
      <h4 className="font-black text-white uppercase text-xs tracking-widest">{title}</h4>
    </div>
    <div className="space-y-2">
      <p className="text-white font-bold text-sm md:text-base leading-tight">
        <span className="text-blue-500">¿Por qué es vital?</span> {why}
      </p>
      <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-light italic">
        {what}
      </p>
    </div>
  </div>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020202] text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* FONDO DECORATIVO PREMIUM */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-full h-[40%] bg-blue-600/10 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-full h-[40%] bg-purple-900/10 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <div className="relative z-10">
        
        {/* PRESENTACIÓN QR DE ALTO IMPACTO */}
        <section className="min-h-screen flex flex-col justify-center items-center py-20 px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter mb-4 bg-gradient-to-b from-white to-white/10 bg-clip-text text-transparent italic leading-none uppercase">
              EMPREWEB
            </h1>
            <p className="text-blue-500 font-black tracking-[0.7em] mb-16 uppercase text-[10px] md:text-xs">
              Estrategia Digital
            </p>
            
            <div className="relative inline-block group">
              <div className="absolute -inset-8 bg-blue-600/20 rounded-full blur-3xl opacity-100 animate-pulse"></div>
              <div className="relative bg-[#0a0a0a] p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)]">
                <div className="bg-white p-4 rounded-[1.5rem] shadow-2xl transition-transform group-hover:scale-105 duration-500">
                  <QRCodeSVG 
                    value="https://agencia-servicios-rho.vercel.app/" 
                    size={240}
                    level="H"
                  />
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-10 py-3 rounded-full shadow-2xl border border-blue-400/20 font-black text-xs uppercase tracking-widest">
                  Escanear para ver precios
                </div>
              </div>
            </div>

            <div className="mt-32 flex flex-col items-center gap-2 text-slate-600">
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Análisis de Estructuras</span>
              <ChevronDown className="animate-bounce" size={24} />
            </div>
          </motion.div>
        </section>

        {/* CONTENIDO TÉCNICO PARA VENTAS */}
        <div className="max-w-7xl mx-auto px-4 md:px-12 space-y-72 pb-60">
          
          {/* 1. SECCIÓN LANDING PAGE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-5 py-2 rounded-full font-bold text-[10px] uppercase tracking-[0.2em]">
                  <Target size={16} /> Foco en Conversión
                </div>
                <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase leading-none">
                  Landing <br/><span className="text-blue-600 not-italic font-thin text-4xl md:text-6xl block">Sales Funnel</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed border-l-2 border-slate-800 pl-6">
                  Una Landing Page no es informativa, es **persuasiva**. Su único trabajo es que el cliente no se pierda y realice una acción: Comprar o Agendar.
                </p>
              </div>

              <div className="space-y-4">
                <SectionDetail 
                  color="border-blue-600"
                  icon={<Zap size={20} />}
                  title="01. Hero Section (Anzuelo)"
                  why="Captura el interés en menos de 2 segundos."
                  what="Aquí atacamos el problema principal del cliente y ofrecemos la solución inmediata con un botón de acción claro."
                />
                <SectionDetail 
                  color="border-yellow-500"
                  icon={<Star size={20} />}
                  title="02. Bloque de Beneficios"
                  why="Elimina las dudas técnicas del cliente."
                  what="Transformamos características aburridas en beneficios reales. No vendemos software, vendemos soluciones."
                />
                <SectionDetail 
                  color="border-green-600"
                  icon={<Users size={20} />}
                  title="03. Prueba Social"
                  why="El cerebro humano busca validación."
                  what="Mostramos que otros ya confiaron en ti. Esto reduce el miedo al riesgo del cliente nuevo."
                />
                <SectionDetail 
                  color="border-red-600"
                  icon={<MousePointer2 size={20} />}
                  title="04. El Cierre (CTA)"
                  why="Guía al usuario al paso final."
                  what="Un formulario simplificado o botón directo a WhatsApp. Eliminamos obstáculos para que te contacten."
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-3xl sticky top-10">
                <img 
                  src="https://res.cloudinary.com/dldx6jj6r/image/upload/v1768858479/screencapture-127-0-0-1-5500-index-html-2026-01-16-00_35_18.png" 
                  alt="Landing Page HD Structure"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </section>

          {/* 2. SECCIÓN WEB CORPORATIVA */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-white/5 pt-32">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-3xl sticky top-10">
                <img 
                  src="https://res.cloudinary.com/dldx6jj6r/image/upload/v1768858479/screencapture-127-0-0-1-5500-index-html-2026-01-16-00_38_43.png" 
                  alt="Corporate Web HD Structure"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-10 order-1 lg:order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 px-5 py-2 rounded-full font-bold text-[10px] uppercase tracking-[0.2em]">
                  <Layout size={16} /> Activo Digital
                </div>
                <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase leading-none">
                  Web <br/><span className="text-purple-600 not-italic font-thin text-4xl md:text-6xl block">Full Authority</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed border-l-2 border-slate-800 pl-6">
                  Es tu sucursal digital abierta 24/7. Genera autoridad, confianza profesional y permite posicionarte orgánicamente en Google.
                </p>
              </div>

              <div className="space-y-4">
                <SectionDetail 
                  color="border-purple-600"
                  icon={<Monitor size={20} />}
                  title="01. Navegación & UX"
                  why="Orden y profesionalismo."
                  what="Un menú estructurado que proyecta que eres una empresa seria con capacidad de resolver múltiples necesidades."
                />
                <SectionDetail 
                  color="border-emerald-500"
                  icon={<TrendingUp size={20} />}
                  title="02. Catálogo de Servicios"
                  why="Muestra la magnitud de tu negocio."
                  what="Grillas visuales que permiten al cliente navegar por todo lo que ofreces, aumentando el ticket promedio de venta."
                />
                <SectionDetail 
                  color="border-blue-500"
                  icon={<Search size={20} />}
                  title="03. Optimización SEO"
                  why="Tráfico gratis desde Google."
                  what="Estructura preparada para blogs y noticias, lo que atrae clientes que buscan soluciones en buscadores."
                />
                <SectionDetail 
                  color="border-slate-500"
                  icon={<Smartphone size={20} />}
                  title="04. Ecosistema de Marca"
                  why="Confianza absoluta."
                  what="Footer con enlaces legales, redes sociales y ubicación física. Le dice al mundo que existes y eres confiable."
                />
              </div>
            </div>
          </section>

        </div>

        {/* CIERRE DE PRESENTACIÓN */}
        <footer className="py-40 bg-black border-t border-white/5 text-center px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter italic uppercase leading-none">
              Impulsa tu <br/><span className="text-blue-600">Negocio.</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-10 opacity-50 mb-20">
               <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-white"><Rocket size={16}/> Scalable Code</div>
               <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-blue-500"><Zap size={16}/> Speed optimized</div>
            </div>
            <p className="text-[10px] font-black text-slate-800 uppercase tracking-[1em]">
              © 2026 EMPREWEB STUDIO • CHILE
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}