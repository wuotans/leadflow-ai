import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Dra. Camila Santos',
    role: 'Clínica Estética — SP',
    text: 'Em 30 dias triplicamos os agendamentos. O atendimento automático no WhatsApp mudou completamente o jogo.',
    avatar: 'CS',
  },
  {
    name: 'Rafael Mendes',
    role: 'Imobiliária Viva — RJ',
    text: 'Antes eu perdia leads por demora na resposta. Agora a IA responde em segundos e já qualifica o cliente.',
    avatar: 'RM',
  },
  {
    name: 'Ana Paula Silva',
    role: 'Studio Fitness — BH',
    text: 'O funil visual me dá clareza total. Sei exatamente onde cada lead está e o que preciso fazer pra fechar.',
    avatar: 'AP',
  },
  {
    name: 'Dr. Carlos Oliveira',
    role: 'Escritório de Advocacia — SP',
    text: 'A landing page que criei em 10 min gera mais leads que o site antigo que custou R$5.000.',
    avatar: 'CO',
  },
  {
    name: 'Mariana Costa',
    role: 'Restaurante Sabor & Arte — Curitiba',
    text: 'As reservas aumentaram 200%. O WhatsApp automático confirma e lembra o cliente do horário.',
    avatar: 'MC',
  },
  {
    name: 'Pedro Almeida',
    role: 'Contabilidade Digital — Floripa',
    text: 'Consegui escalar meu escritório sem contratar mais SDRs. A automação faz o trabalho de 3 pessoas.',
    avatar: 'PA',
  },
];

export default function SocialProof() {
  return (
    <section id="social-proof" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">Depoimentos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4 text-foreground">
            Quem usa, <span className="text-primary">recomenda</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Mais de 500 empresas já transformaram seu atendimento com o LeadFlow AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {Array(5).fill(0).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground text-sm leading-relaxed mb-6">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{item.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}