import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Search, 
  MoreHorizontal, 
  MessageCircle, 
  Mail, 
  Plus,
  Star
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function CRMPage() {
  const clients = [
    {
      id: 1,
      name: "Roberto Almeida",
      email: "roberto.almeida@empresa.com",
      phone: "+55 11 99999-8888",
      status: "VIP",
      ltv: "R$ 45.200",
      lastPurchase: "há 2 dias",
      initials: "RA",
    },
    {
      id: 2,
      name: "Fernanda Costa",
      email: "fernanda.costa@email.com",
      phone: "+55 21 98888-7777",
      status: "Active",
      ltv: "R$ 12.800",
      lastPurchase: "há 1 mês",
      initials: "FC",
    },
    {
      id: 3,
      name: "Carlos Eduardo",
      email: "carlos.edu@tech.com",
      phone: "+55 11 97777-6666",
      status: "New",
      ltv: "R$ 0",
      lastPurchase: "Nunca",
      initials: "CE",
    },
    {
      id: 4,
      name: "Mariana Silva",
      email: "mari.silva@adv.com",
      phone: "+55 31 96666-5555",
      status: "VIP",
      ltv: "R$ 82.150",
      lastPurchase: "há 1 semana",
      initials: "MS",
    },
    {
      id: 5,
      name: "Paulo Ricardo",
      email: "paulo.ricardo@eng.com",
      phone: "+55 41 95555-4444",
      status: "Active",
      ltv: "R$ 8.400",
      lastPurchase: "há 3 meses",
      initials: "PR",
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Meus Clientes
            </h1>
            <p className="text-slate-500 mt-1">
              Gerencie seus passageiros e histórico de viagens.
            </p>
          </div>
          <Button className="shadow-lg shadow-primary/25">
            <Plus className="mr-2 h-4 w-4" />
            Novo Cliente
          </Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Lista de Clientes</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
                  <Input placeholder="Buscar por nome, email..." className="pl-8" />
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
                  <TableHead>Cliente</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>LTV (Gasto Total)</TableHead>
                  <TableHead>Última Compra</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id} className="group hover:bg-slate-50">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 bg-slate-100 text-slate-600 font-bold border border-slate-200">
                          <AvatarFallback>{client.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-bold text-slate-900">{client.name}</div>
                          <div className="text-xs text-slate-500">{client.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={client.status} />
                    </TableCell>
                    <TableCell className="font-mono text-slate-700">{client.ltv}</TableCell>
                    <TableCell className="text-slate-500">{client.lastPurchase}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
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
  if (status === "VIP") {
    return (
      <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200 shadow-none">
        <Star className="h-3 w-3 mr-1 fill-purple-700" /> VIP
      </Badge>
    );
  }
  if (status === "Active") {
    return (
      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-emerald-200 shadow-none">
        Ativo
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="text-slate-500 border-slate-200">
      Novo
    </Badge>
  );
}

import { Filter } from "lucide-react";
