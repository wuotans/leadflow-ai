import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MessageCircle, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusMap = {
  novo: { label: 'Novo', class: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  contato: { label: 'Contato', class: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
  qualificado: { label: 'Qualificado', class: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
  proposta: { label: 'Proposta', class: 'bg-orange-500/10 text-orange-600 border-orange-500/20' },
  fechado: { label: 'Fechado', class: 'bg-green-500/10 text-green-600 border-green-500/20' },
  perdido: { label: 'Perdido', class: 'bg-red-500/10 text-red-600 border-red-500/20' },
};

const sourceMap = {
  whatsapp: '📱 WhatsApp',
  landing_page: '🌐 Landing Page',
  instagram: '📸 Instagram',
  google: '🔍 Google',
  indicacao: '🤝 Indicação',
  outro: '📌 Outro',
};

export default function LeadTable({ leads, onStatusChange }) {
  return (
    <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="font-heading font-semibold">Nome</TableHead>
              <TableHead className="font-heading font-semibold">Contato</TableHead>
              <TableHead className="font-heading font-semibold">Origem</TableHead>
              <TableHead className="font-heading font-semibold">Status</TableHead>
              <TableHead className="font-heading font-semibold">Valor</TableHead>
              <TableHead className="font-heading font-semibold">Data</TableHead>
              <TableHead className="font-heading font-semibold w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                  Nenhum lead encontrado
                </TableCell>
              </TableRow>
            ) : (
              leads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{lead.email}</p>
                      <p className="text-muted-foreground">{lead.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{sourceMap[lead.source] || lead.source}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button>
                          <Badge variant="outline" className={`${statusMap[lead.status]?.class} border cursor-pointer hover:opacity-80`}>
                            {statusMap[lead.status]?.label || lead.status}
                          </Badge>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {Object.entries(statusMap).map(([key, val]) => (
                          <DropdownMenuItem key={key} onClick={() => onStatusChange(lead, key)}>
                            {val.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                  <TableCell className="font-medium">
                    {lead.value ? `R$${lead.value.toLocaleString('pt-BR')}` : '—'}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {lead.created_date ? format(new Date(lead.created_date), 'dd MMM', { locale: ptBR }) : '—'}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" /> Ver detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageCircle className="w-4 h-4 mr-2" /> Enviar WhatsApp
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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