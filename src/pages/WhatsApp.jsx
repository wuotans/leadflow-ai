import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Clock, CheckCheck } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { LeadDB } from '@/lib/localData';

export default function WhatsApp() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    setLeads(LeadDB.list());
  }, []);

  const whatsappLeads = leads.filter(l => l.phone);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">WhatsApp</h1>
        <p className="text-muted-foreground mt-1">Histórico de conversas e contatos</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-2xl border border-border/50 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-foreground">{whatsappLeads.length}</p>
              <p className="text-xs text-muted-foreground">Conversas ativas</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border/50 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <CheckCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-foreground">{leads.filter(l => l.source === 'whatsapp').length}</p>
              <p className="text-xs text-muted-foreground">Leads via WhatsApp</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border/50 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-foreground">&lt; 30s</p>
              <p className="text-xs text-muted-foreground">Tempo médio resposta</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="p-4 border-b border-border/50">
          <h2 className="font-heading font-semibold">Contatos com WhatsApp</h2>
        </div>
        <div className="divide-y divide-border/50">
          {whatsappLeads.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>Nenhum contato com WhatsApp ainda</p>
            </div>
          ) : (
            whatsappLeads.map((lead) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-green-600">{lead.name?.[0] || '?'}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{lead.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Phone className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{lead.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <Badge variant="outline" className="text-xs">{lead.status}</Badge>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      {lead.created_date ? format(new Date(lead.created_date), "dd MMM HH:mm", { locale: ptBR }) : ''}
                    </p>
                  </div>
                  <a href={`https://wa.me/${lead.phone?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}