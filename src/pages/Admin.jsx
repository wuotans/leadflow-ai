import React, { useState, useEffect } from 'react';
import { Users, DollarSign, TrendingUp, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';
import StatsCard from '../components/dashboard/StatsCard';
import AdminClientsTable from '../components/admin/AdminClientsTable';
import AdminPaymentsTable from '../components/admin/AdminPaymentsTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClientDB, PaymentDB } from '@/lib/localData';

const PLAN_COLORS = ['hsl(250, 80%, 60%)', 'hsl(168, 76%, 42%)', 'hsl(43, 74%, 66%)'];

export default function Admin() {
  const [clients, setClients] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setClients(ClientDB.list());
    setPayments(PaymentDB.list());
  }, []);

  const activeClients = clients.filter(c => c.status === 'ativo');
  const mrr = activeClients.reduce((s, c) => s + (c.monthly_value || 0), 0);
  const totalRevenue = payments.filter(p => p.status === 'pago').reduce((s, p) => s + (p.amount || 0), 0);

  const planDistribution = [
    { name: 'Básico', value: clients.filter(c => c.plan === 'basico').length },
    { name: 'Profissional', value: clients.filter(c => c.plan === 'profissional').length },
    { name: 'Premium', value: clients.filter(c => c.plan === 'premium').length },
  ].filter(p => p.value > 0);

  const mrrData = [
    { name: 'Jan', mrr: 2400 },
    { name: 'Fev', mrr: 3200 },
    { name: 'Mar', mrr: 4100 },
    { name: 'Abr', mrr: 5800 },
    { name: 'Mai', mrr: 7200 },
    { name: 'Jun', mrr: mrr || 8400 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground">Painel Admin</h1>
        <p className="text-muted-foreground mt-1">Métricas do negócio e gestão de clientes</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Clientes Ativos" value={activeClients.length} icon={Users} trend={15} color="bg-primary/10" />
        <StatsCard title="MRR" value={`R$${mrr.toLocaleString('pt-BR')}`} icon={TrendingUp} trend={22} color="bg-accent/10" />
        <StatsCard title="Receita Total" value={`R$${totalRevenue.toLocaleString('pt-BR')}`} icon={DollarSign} trend={18} color="bg-green-500/10" />
        <StatsCard title="Ticket Médio" value={activeClients.length ? `R$${Math.round(mrr / activeClients.length)}` : 'R$0'} icon={CreditCard} trend={8} color="bg-orange-500/10" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-card rounded-2xl border border-border/50 p-6"
        >
          <h2 className="font-heading font-semibold text-lg mb-4">Evolução MRR</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mrrData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip
                contentStyle={{ background: 'white', border: '1px solid hsl(220, 13%, 91%)', borderRadius: '12px' }}
                formatter={(value) => [`R$${value.toLocaleString('pt-BR')}`, 'MRR']}
              />
              <Bar dataKey="mrr" fill="hsl(250, 80%, 60%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border/50 p-6"
        >
          <h2 className="font-heading font-semibold text-lg mb-4">Planos</h2>
          {planDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {planDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PLAN_COLORS[index % PLAN_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
              Nenhum cliente cadastrado
            </div>
          )}
          <div className="flex justify-center gap-4 mt-2 flex-wrap">
            {planDistribution.map((plan, i) => (
              <div key={plan.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: PLAN_COLORS[i] }} />
                <span className="text-xs text-muted-foreground">{plan.name} ({plan.value})</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Tabs defaultValue="clients">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="clients">Clientes</TabsTrigger>
          <TabsTrigger value="payments">Pagamentos</TabsTrigger>
        </TabsList>
        <TabsContent value="clients" className="mt-4">
          <AdminClientsTable clients={clients} />
        </TabsContent>
        <TabsContent value="payments" className="mt-4">
          <AdminPaymentsTable payments={payments} clients={clients} />
        </TabsContent>
      </Tabs>
    </div>
  );
}