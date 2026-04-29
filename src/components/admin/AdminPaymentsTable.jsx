import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const statusColors = {
  pago: 'bg-green-500/10 text-green-600 border-green-500/20',
  pendente: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  atrasado: 'bg-red-500/10 text-red-600 border-red-500/20',
  cancelado: 'bg-muted text-muted-foreground border-border',
};

export default function AdminPaymentsTable({ payments, clients }) {
  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client?.company_name || '—';
  };

  return (
    <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="font-heading font-semibold">Cliente</TableHead>
              <TableHead className="font-heading font-semibold">Valor</TableHead>
              <TableHead className="font-heading font-semibold">Plano</TableHead>
              <TableHead className="font-heading font-semibold">Método</TableHead>
              <TableHead className="font-heading font-semibold">Status</TableHead>
              <TableHead className="font-heading font-semibold">Data</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                  Nenhum pagamento registrado
                </TableCell>
              </TableRow>
            ) : (
              payments.map((payment) => (
                <TableRow key={payment.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-medium">{getClientName(payment.client_id)}</TableCell>
                  <TableCell className="font-bold">R${payment.amount?.toLocaleString('pt-BR')}</TableCell>
                  <TableCell className="text-sm capitalize">{payment.plan || '—'}</TableCell>
                  <TableCell className="text-sm uppercase">{payment.method || '—'}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${statusColors[payment.status] || ''} border`}>
                      {payment.status?.charAt(0).toUpperCase() + payment.status?.slice(1) || '—'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {payment.payment_date ? format(new Date(payment.payment_date), 'dd MMM yyyy', { locale: ptBR }) : '—'}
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