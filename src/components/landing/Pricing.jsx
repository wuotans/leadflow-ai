import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Básico',
    price: 'R$97',
    period: '/mês',
    description: 'Para quem está começando a captar leads.',
    features: [
      'Até 200 leads/mês',
      '1 Landing Page',
      'WhatsApp básico',
      'Funil visual',
      'Dashboard simples',
      'Suporte por email',
    ],
    featured: false,
  },
  {
    name: 'Profissional',
    price: 'R$197',
    period: '/mês',
    description: 'Para negócios que querem escalar.',
    features: [
      'Até 1.000 leads/mês',
      '5 Landing Pages',
      'WhatsApp com IA',
      'Funil avançado',
      'Dashboard completo',
      'Automações de follow-up',
      'Integrações',
      'Suporte prioritário',
    ],
    featured: true,
  },
  {
    name: 'Premium',
    price: 'R$397',
    period: '/mês',
    description: 'Para empresas que dominam o mercado.',
    features: [
      'Leads ilimitados',
      'Landing Pages ilimitadas',
      'WhatsApp IA avançada',
      'CRM completo',
      'Dashboard premium',
      'Automações avançadas',
      'API aberta',
      'Gerente de conta dedicado',
      'Onboarding personalizado',
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">Preços</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4 text-foreground">
            Investimento que se <span className="text-primary">paga sozinho</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Basta converter 1 lead a mais por mês para cobrir o investimento.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className={`relative rounded-2xl p-8 border transition-all duration-500 hover:shadow-xl ${
                plan.featured
                  ? 'bg-foreground text-background border-foreground shadow-2xl shadow-foreground/10 scale-105 lg:scale-[1.05]'
                  : 'bg-card border-border/50 hover:shadow-primary/5'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  Mais popular
                </div>
              )}

              <div>
                <h3 className={`font-heading font-bold text-xl ${plan.featured ? 'text-background' : 'text-foreground'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.featured ? 'text-background/60' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className={`font-heading font-extrabold text-4xl ${plan.featured ? 'text-background' : 'text-foreground'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? 'text-background/50' : 'text-muted-foreground'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.featured ? 'text-primary' : 'text-accent'}`} />
                    <span className={`text-sm ${plan.featured ? 'text-background/80' : 'text-muted-foreground'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link to="/dashboard" className="block mt-8">
                <Button
                  className={`w-full h-12 font-semibold rounded-xl ${
                    plan.featured
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25'
                      : 'bg-foreground hover:bg-foreground/90 text-background'
                  }`}
                >
                  Começar agora
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}