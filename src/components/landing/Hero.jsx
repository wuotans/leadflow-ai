import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, TrendingUp, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  })
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Plataforma #1 em captação de leads</span>
          </motion.div>

          <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
            className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-7xl text-foreground leading-[1.1] tracking-tight">
            Pare de perder clientes.{' '}
            <span className="text-primary relative">
              Automatize
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C50 4 250 4 298 10" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
              </svg>
            </span>{' '}
            seu atendimento.
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-body">
            Capte leads pelo WhatsApp, Landing Pages e redes sociais. Acompanhe cada oportunidade em um funil inteligente com IA.
          </motion.p>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible"
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button size="lg" className="text-base font-semibold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 px-8 h-14 rounded-xl group">
                Testar grátis por 7 dias
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-base font-medium h-14 rounded-xl px-8 border-border/50 bg-white/50 backdrop-blur-sm">
              <Play className="mr-2 w-5 h-5" />
              Ver demonstração
            </Button>
          </motion.div>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible"
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { icon: MessageCircle, value: '+2.500', label: 'Leads gerados/mês' },
              { icon: TrendingUp, value: '340%', label: 'Mais conversões' },
              { icon: Sparkles, value: '< 30s', label: 'Tempo de resposta' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-foreground">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard preview mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden border border-border/50 bg-white/50 backdrop-blur-sm shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border/50">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 text-center">
                <div className="inline-block px-4 py-1 rounded-md bg-white/60 text-xs text-muted-foreground">
                  dashboard.leadflow.ai
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-8 bg-gradient-to-b from-background/50 to-white/80">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Leads Hoje', value: '47', color: 'text-primary' },
                  { label: 'Conversões', value: '12', color: 'text-accent' },
                  { label: 'Em Negociação', value: '23', color: 'text-foreground' },
                  { label: 'Revenue', value: 'R$8.4k', color: 'text-primary' },
                ].map((card, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 border border-border/50 shadow-sm">
                    <p className="text-xs text-muted-foreground">{card.label}</p>
                    <p className={`text-2xl font-heading font-bold ${card.color} mt-1`}>{card.value}</p>
                  </div>
                ))}
              </div>
              <div className="h-32 sm:h-48 rounded-xl bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Gráfico de conversões em tempo real</span>
              </div>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 -z-10 bg-primary/10 blur-3xl rounded-full scale-75 opacity-40" />
        </motion.div>
      </div>
    </section>
  );
}