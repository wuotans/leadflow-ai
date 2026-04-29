import React, { useState, useEffect } from 'react';
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { LeadDB } from '@/lib/localData';

const stages = [
  { key: 'novo', label: 'Novos', color: 'bg-blue-500', light: 'bg-blue-50 border-blue-200' },
  { key: 'contato', label: 'Em Contato', color: 'bg-yellow-500', light: 'bg-yellow-50 border-yellow-200' },
  { key: 'qualificado', label: 'Qualificados', color: 'bg-purple-500', light: 'bg-purple-50 border-purple-200' },
  { key: 'proposta', label: 'Proposta', color: 'bg-orange-500', light: 'bg-orange-50 border-orange-200' },
  { key: 'fechado', label: 'Fechados', color: 'bg-green-500', light: 'bg-green-50 border-green-200' },
  { key: 'perdido', label: 'Perdidos', color: 'bg-red-500', light: 'bg-red-50 border-red-200' },
];

const nextStatus = {
  novo: 'contato',
  contato: 'qualificado',
  qualificado: 'proposta',
  proposta: 'fechado',
};

export default function Funnel() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    setLeads(LeadDB.list());
  }, []);

  const handleAdvance = (lead) => {
    const next = nextStatus[lead.status];
    if (next) {
      LeadDB.update(lead.id, { status: next });
      setLeads(LeadDB.list());
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Funil de Vendas</h1>
        <p className="text-muted-foreground mt-1">Visualize e gerencie seu pipeline</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stages.map((stage) => {
          const stageLeads = leads.filter(l => l.status === stage.key);
          const totalValue = stageLeads.reduce((s, l) => s + (l.value || 0), 0);
          return (
            <motion.div
              key={stage.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                <span className="font-heading font-semibold text-sm">{stage.label}</span>
                <Badge variant="secondary" className="text-xs">{stageLeads.length}</Badge>
              </div>
              {totalValue > 0 && (
                <p className="text-xs text-muted-foreground">R${totalValue.toLocaleString('pt-BR')}</p>
              )}
              <div className="space-y-2 min-h-[200px]">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => handleAdvance(lead)}
                    className={`p-3 rounded-xl border ${stage.light} cursor-pointer hover:shadow-md transition-all duration-200 group`}
                  >
                    <p className="font-medium text-sm text-foreground truncate">{lead.name}</p>
                    <p className="text-xs text-muted-foreground mt-1 truncate">{lead.phone || lead.email}</p>
                    {lead.value > 0 && (
                      <p className="text-xs font-semibold text-foreground mt-1">R${lead.value.toLocaleString('pt-BR')}</p>
                    )}
                    {nextStatus[lead.status] && (
                      <p className="text-[10px] text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Clique para avançar →
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}