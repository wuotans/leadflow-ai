import React from 'react';
import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* CTA Section */}
      <div className="bg-foreground py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-background leading-tight">
            Pronto para transformar seu atendimento?
          </h2>
          <p className="text-background/60 mt-4 text-lg max-w-xl mx-auto">
            Comece agora e veja resultados na primeira semana. Sem cartão, sem compromisso.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-14 px-10 rounded-xl shadow-xl shadow-primary/30 group">
              Começar meu teste grátis
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Footer links */}
      <div className="bg-foreground border-t border-background/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-background">LeadFlow AI</span>
            </div>
            <p className="text-background/40 text-sm">
              © 2026 LeadFlow AI. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}