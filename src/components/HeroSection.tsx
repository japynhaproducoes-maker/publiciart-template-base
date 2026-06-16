"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-black -z-10"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full -z-10"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full glass-panel text-sm font-medium text-emerald-400 mb-6 tracking-wider">
            REVOLUCIONE SEU NEGÓCIO
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">
            Escale sua empresa com <br className="hidden md:block" />
            <span className="text-gradient">Inteligência Automática</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Nós construímos sistemas invisíveis que trabalham 24/7 para que você possa focar no que realmente importa: crescer.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 group shadow-[0_0_40px_rgba(37,99,235,0.4)]">
              Começar Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass-panel text-white hover:bg-white/10 rounded-lg font-semibold text-lg transition-all">
              Agendar Consultoria
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
