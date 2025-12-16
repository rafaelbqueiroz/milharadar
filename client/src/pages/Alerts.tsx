import AppLayout from "@/components/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  Plus, 
  Trash2, 
  Edit,
  TrendingDown
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface Alert {
  id: number;
  route: string;
  target: string;
  status: boolean;
  hits: number;
  lastHit: string | null;
}

export default function AlertsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    route: "",
    target: "",
    status: true,
  });

  const { data: alerts = [], isLoading } = useQuery<Alert[]>({
    queryKey: ["/api/alerts"],
  });

  const createAlertMutation = useMutation({
    mutationFn: async (newAlert: typeof formData) => {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAlert),
      });
      if (!res.ok) throw new Error("Failed to create alert");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
      setIsDialogOpen(false);
      setFormData({ route: "", target: "", status: true });
      toast({
        title: "Alerta criado!",
        description: "Você será notificado quando uma oportunidade surgir.",
      });
    },
  });

  const updateAlertMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: boolean }) => {
      const res = await fetch(`/api/alerts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update alert");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
    },
  });

  const deleteAlertMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/alerts/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete alert");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
      toast({
        title: "Alerta removido!",
        description: "O alerta foi excluído com sucesso.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAlertMutation.mutate(formData);
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Meus Alertas
            </h1>
            <p className="text-slate-500 mt-1">
              Seja notificado quando oportunidades surgirem.
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-lg shadow-primary/25" data-testid="button-create-alert">
                <Plus className="mr-2 h-4 w-4" />
                Criar Alerta
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Alerta</DialogTitle>
                <DialogDescription>
                  Configure um alerta para monitorar oportunidades de viagem.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Rota</Label>
                  <Input
                    data-testid="input-alert-route"
                    placeholder="Ex: GRU ✈️ MIA"
                    value={formData.route}
                    onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Critério</Label>
                  <Input
                    data-testid="input-alert-target"
                    placeholder="Ex: Executiva < R$ 5.000"
                    value={formData.target}
                    onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                    required
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" data-testid="button-submit-alert" disabled={createAlertMutation.isPending}>
                    {createAlertMutation.isPending ? "Criando..." : "Criar Alerta"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-slate-500">Carregando...</div>
        ) : alerts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Nenhum alerta criado</h3>
            <p className="text-slate-500 mb-4">Crie seu primeiro alerta para começar a monitorar oportunidades.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className="group hover:border-primary/50 transition-all" data-testid={`card-alert-${alert.id}`}>
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mt-1">
                      <Bell className="h-6 w-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2" data-testid={`text-alert-route-${alert.id}`}>
                        {alert.route}
                        {!alert.status && (
                          <Badge variant="outline" className="text-slate-400 font-normal text-xs">Pausado</Badge>
                        )}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="font-mono text-xs" data-testid={`text-alert-target-${alert.id}`}>
                          {alert.target}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-500 mt-2">
                        Última notificação: {alert.lastHit || "-"} • {alert.hits} ocorrências
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-600">Ativo</span>
                      <Switch
                        checked={alert.status}
                        onCheckedChange={(checked) =>
                          updateAlertMutation.mutate({ id: alert.id, status: checked })
                        }
                        data-testid={`switch-alert-${alert.id}`}
                      />
                    </div>
                    <div className="flex gap-2 border-l pl-6 border-slate-100">
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600" data-testid={`button-edit-${alert.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-slate-400 hover:text-red-600"
                        onClick={() => deleteAlertMutation.mutate(alert.id)}
                        data-testid={`button-delete-${alert.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        
        <Card className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white border-none">
          <CardContent className="p-8 flex items-center gap-6">
            <div className="h-14 w-14 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <TrendingDown className="h-7 w-7 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Dica PRO</h3>
              <p className="text-slate-300 leading-relaxed">
                Alertas de "Queda de Preço" funcionam melhor quando configurados com uma janela de datas flexível (+/- 3 dias). 
                Agentes que usam essa configuração encontram 40% mais oportunidades.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
