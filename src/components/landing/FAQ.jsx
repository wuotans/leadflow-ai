import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: 'Preciso de conhecimento técnico para usar?',
    answer: 'Não! O LeadFlow AI foi feito para ser simples. Qualquer pessoa consegue configurar em menos de 10 minutos, sem precisar de programador ou designer.',
  },
  {
    question: 'Como funciona a integração com WhatsApp?',
    answer: 'Conectamos diretamente ao WhatsApp Business API. Seus leads são respondidos automaticamente pela IA e, quando necessário, transferidos para um atendente humano.',
  },
  {
    question: 'Posso cancelar a qualquer momento?',
    answer: 'Sim, sem multa e sem burocracia. Você pode cancelar diretamente pelo painel a qualquer momento. Seu plano continuará ativo até o final do período pago.',
  },
  {
    question: 'Os leads gerados são realmente qualificados?',
    answer: 'Sim! Nossa IA faz perguntas de qualificação antes de enviar o lead para você. Assim, você só investe tempo em prospects que realmente têm potencial de compra.',
  },
  {
    question: 'Funciona para o meu tipo de negócio?',
    answer: 'Se você precisa captar clientes, funciona. Temos cases de sucesso em clínicas, imobiliárias, escritórios de advocacia, academias, restaurantes, lojas e muito mais.',
  },
  {
    question: 'Tem período de teste gratuito?',
    answer: 'Sim! Oferecemos 7 dias grátis com acesso completo a todas as funcionalidades. Sem precisar inserir cartão de crédito.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">FAQ</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4 text-foreground">
            Dúvidas <span className="text-primary">frequentes</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card rounded-xl border border-border/50 px-6 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/5 transition-all duration-300"
              >
                <AccordionTrigger className="font-heading font-semibold text-left text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}