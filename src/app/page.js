"use client";
import React from 'react';
import { motion } from "framer-motion";
import { 
  CheckCircle2, Monitor, Target, Zap, 
  Layout, Rocket, Smartphone, ChevronDown, 
  MousePointer2, Users, Star, TrendingUp, Search,
  ExternalLink, Briefcase
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

// COMPONENTE: EXPLICADOR DE SECCIONES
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

// COMPONENTE: TARJETA DE PORTAFOLIO
const PortfolioCard = ({ title, link, category }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="relative group bg-white/[0.03] border border-white/10 p-8 rounded-[2rem] overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
      <Briefcase size={40} className="text-blue-500" />
    </div>
    <span className="text-blue-500 font-black text-[10px] uppercase tracking-widest mb-2 block">{category}</span>
    <h3 className="text-2xl font-black text-white mb-6 uppercase italic">{title}</h3>
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-black text-xs uppercase hover:bg-blue-600 hover:text-white transition-all shadow-xl"
    >
      Ver Proyecto <ExternalLink size={14} />
    </a>
  </motion.div>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020202] text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* FONDO DECORATIVO */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-full h-[40%] bg-blue-600/10 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-full h-[40%] bg-purple-900/10 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <div className="relative z-10">
        
        {/* HERO / QR */}
        <section className="min-h-screen flex flex-col justify-center items-center py-20 px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter mb-4 bg-gradient-to-b from-white to-white/10 bg-clip-text text-transparent italic leading-none uppercase text-center w-full">
              EMPREWEB
            </h1>
            <p className="text-blue-500 font-black tracking-[0.7em] mb-16 uppercase text-[10px] md:text-xs">
              Estrategia Digital Premium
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
                  Escanear para ver Demo
                </div>
              </div>
            </div>

            <div className="mt-32 flex flex-col items-center gap-2 text-slate-600">
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Análisis & Casos de Éxito</span>
              <ChevronDown className="animate-bounce" size={24} />
            </div>
          </motion.div>
        </section>

        {/* CONTENIDO DE VENTA */}
        <div className="max-w-7xl mx-auto px-4 md:px-12 space-y-72 pb-20">
          
          {/* LANDING PAGE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-5 py-2 rounded-full font-bold text-[10px] uppercase tracking-[0.2em]">
                  <Target size={16} /> Foco en Conversión
                </div>
                <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase leading-none">
                  Landing <br/><span className="text-blue-600 not-italic font-thin text-4xl md:text-6xl block text-center md:text-left">Sales Funnel</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed border-l-2 border-slate-800 pl-6 hidden md:block">
                  Una Landing Page es una herramienta persuasiva. Su único trabajo es guiar al usuario a Comprar o Agendar.
                </p>
              </div>

              <div className="space-y-4">
                <SectionDetail color="border-blue-600" icon={<Zap size={20} />} title="01. Hero Section" why="Captura el interés en 2 segundos." what="Beneficio principal y solución inmediata." />
                <SectionDetail color="border-yellow-500" icon={<Star size={20} />} title="02. Beneficios" why="Elimina dudas técnicas." what="Transformamos características en soluciones." />
                <SectionDetail color="border-green-600" icon={<Users size={20} />} title="03. Prueba Social" why="Buscamos validación." what="Testimonios que validan tu servicio." />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-3xl sticky top-10">
                <img src="https://res.cloudinary.com/dldx6jj6r/image/upload/v1768858479/screencapture-127-0-0-1-5500-index-html-2026-01-16-00_35_18.png" className="w-full h-auto block" alt="Landing" />
              </div>
            </div>
          </section>

          {/* WEB CORPORATIVA */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-white/5 pt-32">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-3xl sticky top-10">
                <img src="https://res.cloudinary.com/dldx6jj6r/image/upload/v1768858479/screencapture-127-0-0-1-5500-index-html-2026-01-16-00_38_43.png" className="w-full h-auto block" alt="Web" />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-10 order-1 lg:order-2">
              <div className="space-y-4 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 px-5 py-2 rounded-full font-bold text-[10px] uppercase tracking-[0.2em]">
                  <Layout size={16} /> Activo Digital
                </div>
                <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase leading-none">
                  Web <br/><span className="text-purple-600 not-italic font-thin text-4xl md:text-6xl block text-center md:text-left">Full Authority</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed border-l-2 border-slate-800 pl-6 hidden md:block">
                  Tu sucursal digital 24/7. Genera autoridad y posicionamiento orgánico en Google.
                </p>
              </div>

              <div className="space-y-4">
                <SectionDetail color="border-purple-600" icon={<Monitor size={20} />} title="01. Navegación & UX" why="Orden y profesionalismo." what="Menú estructurado para múltiples servicios." />
                <SectionDetail color="border-emerald-500" icon={<TrendingUp size={20} />} title="02. Catálogo" why="Muestra magnitud." what="Grillas visuales de todo lo que ofreces." />
                <SectionDetail color="border-blue-500" icon={<Search size={20} />} title="03. SEO Ready" why="Tráfico gratis." what="Estructura preparada para buscadores." />
              </div>
            </div>
          </section>

          {/* --- NUEVA SECCIÓN: TRABAJOS REALIZADOS (PORTFOLIO) --- */}
          <section className="pt-32 border-t border-white/5">
            <div className="text-center mb-20 space-y-4">
               <h2 className="text-5xl md:text-8xl font-black text-white italic uppercase tracking-tighter">PORTAFOLIO <br/><span className="text-blue-500 not-italic font-thin text-4xl md:text-6xl">Casos de Éxito</span></h2>
               <p className="text-slate-500 text-lg max-w-2xl mx-auto uppercase font-bold tracking-widest">Tecnología real aplicada a negocios reales</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <PortfolioCard 
                category="Adopción & Comunidad"
                title="TalaHuellas" 
                link="https://huella-app-six.vercel.app/" 
              />
              <PortfolioCard 
                category="Estética & Gestión"
                title="Barber Pro" 
                link="https://barber-pro-app.vercel.app/" 
              />
              <PortfolioCard 
                category="TCG & Juegos"
                title="Forja Deck" 
                link="https://deck-myl.vercel.app/" 
              />
              <PortfolioCard 
                category="Gastronomía & Store"
                title="Masa Master" 
                link="https://masa-master.vercel.app/" 
              />
            </div>
          </section>

        </div>

        {/* FOOTER */}
        <footer className="py-40 bg-black border-t border-white/5 text-center px-6">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter italic uppercase leading-none">
              Impulsa tu <br/><span className="text-blue-600">Negocio.</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-10 opacity-50 mb-20 uppercase text-[10px] font-black tracking-[0.4em]">
               <div className="flex items-center gap-2"><Rocket size={16}/> Scalable Code</div>
               <div className="flex items-center gap-2 text-blue-500"><Zap size={16}/> Speed optimized</div>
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