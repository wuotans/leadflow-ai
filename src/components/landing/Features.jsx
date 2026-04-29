import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, BarChart3, Users, Zap, Globe, Brain } from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Integrado',
    description: 'Responda leads automaticamente via WhatsApp com IA. Reduza o tempo de resposta para segundos.',
    color: 'bg-green-500/10 text-green-600',
  },
  {
    icon: Globe,
    title: 'Landing Pages',
    description: 'Crie landing pages de alta conversão em minutos. Templates prontos para cada nicho.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Users,
    title: 'CRM Simples',
    description: 'Gerencie todo seu funil de vendas em um painel visual. Arraste e solte para avançar leads.',
    color: 'bg-accent/10 text-accent',
  },
  {
    icon: BarChart3,
    title: 'Dashboard Inteligente',
    description: 'Métricas em tempo real. Saiba de onde vem cada lead e qual canal converte mais.',
    color: 'bg-orange-500/10 text-orange-600',
  },
  {
    icon: Brain,
    title: 'IA Conversacional',
    description: 'Qualifique leads automaticamente com perguntas inteligentes antes de passar pro vendedor.',
    color: 'bg-purple-500/10 text-purple-600',
  },
  {
    icon: Zap,
    title: 'Automações',
    description: 'Crie fluxos de follow-up automáticos. Nunca mais esqueça de acompanhar um lead.',
    color: 'bg-yellow-500/10 text-yellow-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">Funcionalidades</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4 text-foreground">
            Tudo que você precisa para{' '}
            <span className="text-primary">vender mais</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Uma plataforma completa para captar, nutrir e converter leads em clientes fiéis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative p-6 lg:p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}