import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plane, 
  Calendar as CalendarIcon, 
  Users, 
  Search as SearchIcon, 
  ArrowRight,
  Filter,
  RefreshCw,
  Sparkles
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

export default function SearchPage() {
  const [date, setDate] = useState<Date>();

  return (
    <AppLayout>
      <div className="space-y-8 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Nova Cotação
          </h1>
          <p className="text-slate-500 mt-1">
            Busque em milhas, pagante e consolidadora simultaneamente.
          </p>
        </div>

        <Card className="border-none shadow-xl bg-white dark:bg-slate-900 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary to-blue-400"></div>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Dados da Viagem</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-8">
                  <RefreshCw className="mr-2 h-3.5 w-3.5" />
                  Limpar
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <Label>Origem</Label>
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="GRU, CGH, VCP..." 
                    className="pl-9 font-mono uppercase" 
                    defaultValue="GRU"
                  />
                </div>
              </div>
              
              <div className="flex items-end pb-2 justify-center">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Button>
              </div>

              <div className="flex-1 space-y-2">
                <Label>Destino</Label>
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-4 w-4 text-slate-400 transform rotate-90" />
                  <Input 
                    placeholder="MIA, CDG, LIS..." 
                    className="pl-9 font-mono uppercase" 
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Data de Ida</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP", { locale: ptBR }) : <span>Selecione a data</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Data de Volta (Opcional)</Label>
                <Button variant="outline" className="w-full justify-start text-left font-normal text-muted-foreground">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  <span>Selecione a data</span>
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Passageiros</Label>
                <Select defaultValue="1">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Adulto</SelectItem>
                    <SelectItem value="2">2 Adultos</SelectItem>
                    <SelectItem value="3">2 Adultos, 1 Criança</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <Label className="text-base">Classe de Cabine</Label>
                <div className="flex gap-2">
                  <Button variant="default" className="flex-1">Econômica</Button>
                  <Button variant="outline" className="flex-1">Executiva</Button>
                  <Button variant="outline" className="flex-1">Primeira</Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base flex items-center gap-2">
                  Flexibilidade
                  <span className="text-xs font-normal text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Recomendado
                  </span>
                </Label>
                <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="flex-dates" className="rounded border-slate-300 text-primary focus:ring-primary" defaultChecked />
                    <label htmlFor="flex-dates" className="text-sm font-medium text-slate-700">+/- 3 dias</label>
                  </div>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="nearby-airports" className="rounded border-slate-300 text-primary focus:ring-primary" />
                    <label htmlFor="nearby-airports" className="text-sm font-medium text-slate-700">Aeroportos Próximos</label>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Link href="/results">
                <Button size="lg" className="w-full md:w-auto px-8 text-lg h-12 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
                  <SearchIcon className="mr-2 h-5 w-5" />
                  Buscar Melhores Ofertas
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Searches */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Buscas Recentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <RecentSearchCard 
              route="GRU - MIA" 
              dates="15 Out - 22 Out" 
              pax="2 Adultos" 
              classType="Executiva"
              time="há 2 horas"
            />
            <RecentSearchCard 
              route="GIG - LIS" 
              dates="02 Nov - 15 Nov" 
              pax="1 Adulto" 
              classType="Econômica"
              time="há 4 horas"
            />
            <RecentSearchCard 
              route="VCP - MCO" 
              dates="10 Dez - 20 Dez" 
              pax="2 Adultos, 2 Crianças" 
              classType="Econômica"
              time="ontem"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function RecentSearchCard({ route, dates, pax, classType, time }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-2">
        <div className="font-bold text-slate-900 group-hover:text-primary transition-colors">{route}</div>
        <div className="text-xs text-slate-400">{time}</div>
      </div>
      <div className="text-sm text-slate-600 mb-1">{dates}</div>
      <div className="flex gap-2 text-xs text-slate-500">
        <span className="bg-slate-100 px-1.5 py-0.5 rounded">{pax}</span>
        <span className="bg-slate-100 px-1.5 py-0.5 rounded">{classType}</span>
      </div>
    </div>
  );
}
