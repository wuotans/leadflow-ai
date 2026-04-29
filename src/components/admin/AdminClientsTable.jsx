import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const planColors = {
  basico: 'bg-secondary text-secondary-foreground',
  profissional: 'bg-primary/10 text-primary',
  premium: 'bg-accent/10 text-accent',
};

const statusColors = {
  ativo: 'bg-green-500/10 text-green-600 border-green-500/20',
  inativo: 'bg-muted text-muted-foreground border-border',
  trial: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  cancelado: 'bg-red-500/10 text-red-600 border-red-500/20',
};

export default function AdminClientsTable({ clients }) {
  return (
    <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="font-heading font-semibold">Empresa</TableHead>
              <TableHead className="font-heading font-semibold">Contato</TableHead>
              <TableHead className="font-heading font-semibold">Segmento</TableHead>
              <TableHead className="font-heading font-semibold">Plano</TableHead>
              <TableHead className="font-heading font-semibold">Status</TableHead>
              <TableHead className="font-heading font-semibold">Valor/mês</TableHead>
              <TableHead className="font-heading font-semibold">Data</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                  Nenhum cliente cadastrado
                </TableCell>
              </TableRow>
            ) : (
              clients.map((client) => (
                <TableRow key={client.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-medium">{client.company_name}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{client.contact_name}</p>
                      <p className="text-muted-foreground text-xs">{client.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm capitalize">{client.segment?.replace(/_/g, ' ') || '—'}</TableCell>
                  <TableCell>
                    <Badge className={planColors[client.plan] || ''}>
                      {client.plan?.charAt(0).toUpperCase() + client.plan?.slice(1) || '—'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${statusColors[client.status] || ''} border`}>
                      {client.status?.charAt(0).toUpperCase() + client.status?.slice(1) || '—'}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    {client.monthly_value ? `R$${client.monthly_value.toLocaleString('pt-BR')}` : '—'}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {client.created_date ? format(new Date(client.created_date), 'dd MMM yyyy', { locale: ptBR }) : '—'}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}