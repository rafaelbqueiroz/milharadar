import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  Plus, 
  Plane, 
  Trash2, 
  Edit,
  DollarSign,
  TrendingDown
} from "lucide-react";

export default function AlertsPage() {
  const alerts = [
    {
      id: 1,
      route: "GRU ✈️ MIA",
      target: "Executiva < R$ 5.000",
      status: true,
      hits: 3,
      lastHit: "Hoje, 09:30",
    },
    {
      id: 2,
      route: "Qualquer ✈️ LIS",
      target: "Econômica < R$ 3.000",
      status: true,
      hits: 0,
      lastHit: "-",
    },
    {
      id: 3,
      route: "VCP ✈️ MCO",
      target: "Azul Fidelidade < 60k pts",
      status: false,
      hits: 12,
      lastHit: "Ontem",
    },
  ];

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
          <Button className="shadow-lg shadow-primary/25">
            <Plus className="mr-2 h-4 w-4" />
            Criar Alerta
          </Button>
        </div>

        <div className="grid gap-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className="group hover:border-primary/50 transition-all">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mt-1">
                    <Bell className="h-6 w-6 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                      {alert.route}
                      {!alert.status && (
                        <Badge variant="outline" className="text-slate-400 font-normal text-xs">Pausado</Badge>
                      )}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="font-mono text-xs">
                        {alert.target}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-500 mt-2">
                      Última notificação: {alert.lastHit} • {alert.hits} ocorrências
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-600">Ativo</span>
                    <Switch checked={alert.status} />
                  </div>
                  <div className="flex gap-2 border-l pl-6 border-slate-100">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Pro Tip */}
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
