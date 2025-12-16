import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Clock, 
  CheckCircle2,
  Download,
  Send
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";

interface Quotation {
  id: number;
  quotationId: string;
  clientName: string;
  route: string;
  dates: string;
  pax: string;
  price: string;
  profit: string;
  status: string;
  createdAt: string;
}

export default function QuotationsPage() {
  const { data: quotations = [], isLoading } = useQuery<Quotation[]>({
    queryKey: ["/api/quotations"],
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Hoje, ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Ontem, ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('pt-BR');
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Minhas Cotações
            </h1>
            <p className="text-slate-500 mt-1">
              Gerencie propostas enviadas e acompanhe o status de fechamento.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" data-testid="button-export">
              <Download className="mr-2 h-4 w-4" /> Exportar Relatório
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Histórico de Cotações</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
                  <Input placeholder="Buscar por ID, cliente..." className="pl-8" data-testid="input-search-quotations" />
                </div>
                <Button variant="outline" size="icon" data-testid="button-filter">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-slate-500">Carregando...</div>
            ) : quotations.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                Nenhuma cotação encontrada. Crie sua primeira cotação!
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Rota / Detalhes</TableHead>
                    <TableHead>Valor Venda</TableHead>
                    <TableHead>Lucro Est.</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Criado em</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotations.map((quote) => (
                    <TableRow key={quote.id} className="group hover:bg-slate-50" data-testid={`row-quotation-${quote.id}`}>
                      <TableCell className="font-mono text-xs font-medium text-slate-500" data-testid={`text-quotation-id-${quote.id}`}>
                        {quote.quotationId}
                      </TableCell>
                      <TableCell className="font-medium text-slate-900">
                        {quote.clientName}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-700">{quote.route}</span>
                          <span className="text-xs text-slate-500">{quote.dates} • {quote.pax}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-slate-900">{quote.price}</TableCell>
                      <TableCell className="text-emerald-600 font-medium">{quote.profit}</TableCell>
                      <TableCell>
                        <StatusBadge status={quote.status} />
                      </TableCell>
                      <TableCell className="text-slate-500 text-sm">{formatDate(quote.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600" title="Ver PDF" data-testid={`button-pdf-${quote.id}`}>
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-green-600" title="Reenviar" data-testid={`button-resend-${quote.id}`}>
                            <Send className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500" data-testid={`button-more-${quote.id}`}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "approved") {
    return (
      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-emerald-200 shadow-none">
        <CheckCircle2 className="h-3 w-3 mr-1" /> Aprovada
      </Badge>
    );
  }
  if (status === "pending") {
    return (
      <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-amber-200 shadow-none">
        <Clock className="h-3 w-3 mr-1" /> Pendente
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="text-slate-500 border-slate-200 bg-slate-50">
      Expirada
    </Badge>
  );
}
