import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpRight, 
  TrendingUp, 
  Users, 
  Search, 
  Clock, 
  AlertCircle,
  Plane
} from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Bom dia, Agente 🚀
            </h1>
            <p className="text-slate-500 mt-1">
              Você tem <span className="font-semibold text-primary">5 novos alertas</span> e <span className="font-semibold text-primary">3 cotações pendentes</span>.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/search">
              <Button size="lg" className="shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                <Search className="mr-2 h-4 w-4" />
                Nova Cotação
              </Button>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard 
            title="Lucro Líquido (Mês)" 
            value="R$ 14.250" 
            trend="+12%" 
            trendUp={true}
            icon={TrendingUp}
          />
          <MetricCard 
            title="Emissões Realizadas" 
            value="24" 
            trend="+4" 
            trendUp={true}
            icon={Plane}
          />
          <MetricCard 
            title="Tempo Médio Cotação" 
            value="2m 15s" 
            trend="-18min" 
            trendUp={true}
            icon={Clock}
          />
          <MetricCard 
            title="Clientes Ativos" 
            value="58" 
            trend="+3" 
            trendUp={true}
            icon={Users}
          />
        </div>

        {/* Main Actions Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity / Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Oportunidades Recentes</h2>
              <Button variant="ghost" size="sm">Ver tudo</Button>
            </div>
            
            <div className="space-y-3">
              <OpportunityCard 
                route="GRU ✈️ MIA"
                date="15 Out - 22 Out"
                airline="LATAM"
                type="Business"
                price="R$ 4.250"
                profit="R$ 1.200"
                tag="Alta Demanda"
              />
              <OpportunityCard 
                route="GIG ✈️ LIS"
                date="02 Nov - 15 Nov"
                airline="TAP"
                type="Economy"
                price="R$ 2.890"
                profit="R$ 450"
                tag="Flash Deal"
              />
              <OpportunityCard 
                route="GRU ✈️ CDG"
                date="10 Dez - 05 Jan"
                airline="Air France"
                type="Business"
                price="R$ 8.100"
                profit="R$ 2.150"
                tag="Natal"
              />
            </div>
          </div>

          {/* Quick Actions / Alerts */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900">Alertas do Sistema</h2>
            <Card className="border-l-4 border-l-amber-500 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-slate-900">Smiles: Bônus de Transferência</h4>
                    <p className="text-sm text-slate-500 mt-1">100% de bônus para clientes Livelo até 23:59 de hoje.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-emerald-500 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-emerald-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-slate-900">Dólar em Queda</h4>
                    <p className="text-sm text-slate-500 mt-1">Cotação a R$ 4,85. Bom momento para emissões pagantes internacionais.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-900 text-white border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Dica do Dia</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">
                  Clientes Platinum na LATAM estão conseguindo upgrades gratuitos em voos para Santiago. Verifique seus clientes VIP.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function MetricCard({ title, value, trend, trendUp, icon: Icon }: any) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
          </div>
          <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center">
            <Icon className="h-5 w-5 text-slate-600" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className={cn("font-medium flex items-center", trendUp ? "text-emerald-600" : "text-rose-600")}>
            {trend}
            <ArrowUpRight className={cn("h-4 w-4 ml-0.5", !trendUp && "rotate-90")} />
          </span>
          <span className="text-slate-400 ml-2">vs. mês anterior</span>
        </div>
      </CardContent>
    </Card>
  );
}

function OpportunityCard({ route, date, airline, type, price, profit, tag }: any) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
            {airline.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h4 className="font-bold text-slate-900">{route}</h4>
            <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
              <span>{date}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className={cn(
                "px-1.5 py-0.5 rounded text-xs font-medium",
                type === "Business" ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-700"
              )}>
                {type}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="font-bold text-lg text-slate-900">{price}</div>
          <div className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block mt-1">
            Lucro: {profit}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper for class names
import { cn } from "@/lib/utils";
