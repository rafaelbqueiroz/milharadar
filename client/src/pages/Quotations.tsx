import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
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
import { cn } from "@/lib/utils";

export default function QuotationsPage() {
  const quotations = [
    {
      id: "COT-9821",
      client: "Roberto Almeida",
      route: "GRU ✈️ MIA",
      dates: "15-22 Out",
      pax: "2 Adultos",
      price: "R$ 6.100",
      profit: "R$ 1.850",
      status: "pending",
      created: "Hoje, 09:30",
    },
    {
      id: "COT-9820",
      client: "Fernanda Costa",
      route: "GIG ✈️ LIS",
      dates: "02-15 Nov",
      pax: "1 Adulto",
      price: "R$ 3.450",
      profit: "R$ 610",
      status: "approved",
      created: "Ontem, 16:45",
    },
    {
      id: "COT-9819",
      client: "Tech Solutions Ltda",
      route: "GRU ✈️ SFO",
      dates: "10-20 Jan",
      pax: "3 Executiva",
      price: "R$ 28.900",
      profit: "R$ 5.200",
      status: "expired",
      created: "14/12/2024",
    },
    {
      id: "COT-9818",
      client: "Mariana Silva",
      route: "VCP ✈️ MCO",
      dates: "20-30 Dez",
      pax: "2 Ad, 2 Cr",
      price: "R$ 12.400",
      profit: "R$ 2.100",
      status: "pending",
      created: "14/12/2024",
    },
  ];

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
            <Button variant="outline">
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
                  <Input placeholder="Buscar por ID, cliente..." className="pl-8" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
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
                  <TableRow key={quote.id} className="group hover:bg-slate-50">
                    <TableCell className="font-mono text-xs font-medium text-slate-500">
                      {quote.id}
                    </TableCell>
                    <TableCell className="font-medium text-slate-900">
                      {quote.client}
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
                    <TableCell className="text-slate-500 text-sm">{quote.created}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600" title="Ver PDF">
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-green-600" title="Reenviar">
                          <Send className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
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
