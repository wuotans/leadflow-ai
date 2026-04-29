import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, DollarSign, MessageCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import StatsCard from '../components/dashboard/StatsCard';
import LeadTable from '../components/dashboard/LeadTable';
import { LeadDB } from '@/lib/localData';

export default function Dashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    setLeads(LeadDB.list());
  }, []);

  const handleStatusChange = (lead, newStatus) => {
    LeadDB.update(lead.id, { status: newStatus });
    setLeads(LeadDB.list());
  };

  const stats = {
    total: leads.length,
    novos: leads.filter(l => l.status === 'novo').length,
    fechados: leads.filter(l => l.status === 'fechado').length,
    valor: leads.filter(l => l.status === 'fechado').reduce((s, l) => s + (l.value || 0), 0),
  };

  const chartData = [
    { name: 'Seg', leads: 12, conversoes: 3 },
    { name: 'Ter', leads: 19, conversoes: 5 },
    { name: 'Qua', leads: 15, conversoes: 4 },
    { name: 'Qui', leads: 22, conversoes: 7 },
    { name: 'Sex', leads: 28, conversoes: 9 },
    { name: 'Sáb', leads: 18, conversoes: 6 },
    { name: 'Dom', leads: 10, conversoes: 2 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Visão geral do seu funil de vendas</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total de Leads" value={stats.total} icon={Users} trend={12} color="bg-primary/10" />
        <StatsCard title="Leads Novos" value={stats.novos} icon={MessageCircle} trend={8} color="bg-blue-500/10" />
        <StatsCard title="Fechados" value={stats.fechados} icon={TrendingUp} trend={24} color="bg-green-500/10" />
        <StatsCard title="Revenue" value={`R$${stats.valor.toLocaleString('pt-BR')}`} icon={DollarSign} trend={18} color="bg-accent/10" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl border border-border/50 p-6"
      >
        <h2 className="font-heading font-semibold text-lg mb-4">Leads vs Conversões — Última Semana</h2>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(250, 80%, 60%)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="hsl(250, 80%, 60%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorConversoes" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(168, 76%, 42%)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="hsl(168, 76%, 42%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
            <Tooltip
              contentStyle={{
                background: 'white',
                border: '1px solid hsl(220, 13%, 91%)',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
            />
            <Area type="monotone" dataKey="leads" stroke="hsl(250, 80%, 60%)" fill="url(#colorLeads)" strokeWidth={2} name="Leads" />
            <Area type="monotone" dataKey="conversoes" stroke="hsl(168, 76%, 42%)" fill="url(#colorConversoes)" strokeWidth={2} name="Conversões" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div>
        <h2 className="font-heading font-semibold text-lg mb-4">Leads Recentes</h2>
        <LeadTable leads={leads.slice(0, 10)} onStatusChange={handleStatusChange} />
      </div>
    </div>
  );
}