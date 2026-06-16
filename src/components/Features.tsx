"use client";
import { motion } from "framer-motion";
import { Bot, Zap, Lock } from "lucide-react";

const features = [
  {
    icon: <Bot className="w-8 h-8 text-blue-400" />,
    title: "Agentes de IA Exclusivos",
    description: "Atendimento humano, rápido e 24h por dia para converter seus leads em clientes pagantes enquanto você dorme."
  },
  {
    icon: <Zap className="w-8 h-8 text-emerald-400" />,
    title: "Esteira de Automação",
    description: "Elimine o trabalho braçal. Conectamos seu WhatsApp, CRM e pagamentos em um fluxo único e contínuo."
  },
  {
    icon: <Lock className="w-8 h-8 text-purple-400" />,
    title: "Infraestrutura Premium",
    description: "Seu sistema hospedado em servidores de altíssima performance com certificado de segurança e backup em tempo real."
  }
];

export default function Features() {
  return (
    <section className="py-24 relative bg-[#020617]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Por que escolher a <span className="text-gradient">Nossa Tecnologia?</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Soluções desenhadas meticulosamente para entregar o máximo de resultado com o mínimo de fricção.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
