"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  return (
    <section className="py-24 relative bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl border-white/10"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Pronto para dar o próximo passo?</h2>
            <p className="text-slate-400">Preencha os dados abaixo e nossa IA entrará em contato em menos de 1 minuto.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setLoading(true); setTimeout(() => setLoading(false), 2000); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Nome da Empresa</label>
                <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Sua Empresa LTDA" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">WhatsApp (com DDD)</label>
                <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="(11) 99999-9999" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Qual é o seu maior desafio hoje?</label>
              <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Ex: Preciso de mais clientes, quero automatizar meu atendimento..."></textarea>
            </div>

            <button disabled={loading} type="submit" className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-semibold py-4 rounded-lg transition-all shadow-[0_0_30px_rgba(37,99,235,0.3)]">
              {loading ? "Processando..." : "Solicitar Orçamento Automático"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
