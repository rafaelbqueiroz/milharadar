import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plane, 
  Clock, 
  ArrowRight, 
  Check, 
  MessageSquare, 
  Copy, 
  Star,
  AlertTriangle,
  ChevronDown,
  Info
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ResultsPage() {
  return (
    <AppLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Search Summary Header */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">GRU</span>
              <span className="text-xs text-slate-500 font-medium">São Paulo</span>
            </div>
            <div className="flex flex-col items-center text-slate-400">
              <div className="flex items-center gap-2 mb-1">
                <div className="h-[2px] w-12 bg-slate-300"></div>
                <Plane className="h-5 w-5 rotate-90" />
                <div className="h-[2px] w-12 bg-slate-300"></div>
              </div>
              <span className="text-xs font-medium">8h 45m • Direto</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">MIA</span>
              <span className="text-xs text-slate-500 font-medium">Miami</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 border-l border-slate-200 pl-6">
            <div>
              <div className="text-sm text-slate-500">Data</div>
              <div className="font-semibold text-slate-900">15 Out, 2024</div>
            </div>
            <div>
              <div className="text-sm text-slate-500">Passageiros</div>
              <div className="font-semibold text-slate-900">2 Adultos</div>
            </div>
            <div>
              <div className="text-sm text-slate-500">Classe</div>
              <div className="font-semibold text-slate-900">Executiva</div>
            </div>
            <Button variant="outline" size="sm">Alterar Busca</Button>
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="relative">
          <div className="absolute -top-3 left-6 z-10">
            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none px-3 py-1 shadow-lg flex gap-1">
              <Star className="h-3 w-3 fill-white" /> Recomendação MilhaRadar
            </Badge>
          </div>
          <Card className="border-2 border-emerald-500/50 shadow-lg bg-emerald-50/10 dark:bg-emerald-950/10">
            <CardContent className="p-6 pt-8">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    Emissão via Milhas (Smiles)
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">Maior Lucro</Badge>
                  </h3>
                  <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                    Encontramos uma disponibilidade "Award" na American Airlines via Smiles. 
                    O custo em milhas é extremamente baixo comparado ao pagante, gerando um spread de 45%.
                  </p>
                  <div className="mt-4 flex gap-4">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="text-xs text-slate-500 uppercase font-bold">Custo Total</div>
                      <div className="text-lg font-bold text-slate-900 dark:text-white">R$ 4.250</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="text-xs text-slate-500 uppercase font-bold">Preço de Venda</div>
                      <div className="text-lg font-bold text-emerald-600">R$ 6.100</div>
                    </div>
                    <div className="bg-emerald-100 dark:bg-emerald-900 p-3 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      <div className="text-xs text-emerald-700 dark:text-emerald-300 uppercase font-bold">Lucro Líquido</div>
                      <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">R$ 1.850</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3 min-w-[200px]">
                  <WhatsAppModal />
                  <Button variant="outline" className="w-full">Ver Detalhes</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Table */}
        <h3 className="text-xl font-bold text-slate-900 mt-8">Todas as Opções</h3>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">Todas (3)</TabsTrigger>
            <TabsTrigger value="milhas">Milhas</TabsTrigger>
            <TabsTrigger value="pagante">Pagante</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4 mt-4">
            {/* Option 1: Milhas (The Best) */}
            <ResultCard 
              type="milhas"
              provider="Smiles (American Airlines)"
              price="120.000 pts"
              taxes="+ R$ 250 taxas"
              totalCost="R$ 4.250"
              marketPrice="R$ 18.500"
              profit="R$ 1.850"
              score={9.8}
              tags={["Executiva", "Bagagem 2x32kg"]}
            />

            {/* Option 2: Consolidadora */}
            <ResultCard 
              type="consolidadora"
              provider="Confiança Consolidadora"
              price="R$ 5.890"
              taxes="taxas inclusas"
              totalCost="R$ 5.890"
              marketPrice="R$ 6.500"
              profit="R$ 610"
              score={7.5}
              tags={["Econômica Premium", "Reembolsável"]}
            />

            {/* Option 3: Pagante (OTA) */}
            <ResultCard 
              type="pagante"
              provider="Google Flights / AA Direto"
              price="R$ 6.500"
              taxes="taxas inclusas"
              totalCost="R$ 6.500"
              marketPrice="R$ 6.500"
              profit="R$ 0 (Repasse)"
              score={5.2}
              tags={["Econômica Premium"]}
              warning="Margem zero. Use apenas se o cliente exigir nota fiscal direta."
            />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

function ResultCard({ type, provider, price, taxes, totalCost, marketPrice, profit, score, tags, warning }: any) {
  const isMilhas = type === "milhas";
  
  return (
    <Card className="hover:border-primary/50 transition-all group">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          {/* Left: Info */}
          <div className="flex-1 p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={cn(
                    "uppercase text-xs font-bold tracking-wider",
                    isMilhas ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-slate-50 text-slate-700"
                  )}>
                    {type}
                  </Badge>
                  <h4 className="font-bold text-slate-900">{provider}</h4>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="font-normal">{tag}</Badge>
                  ))}
                </div>
                {warning && (
                  <div className="mt-3 flex items-center gap-2 text-amber-600 text-sm bg-amber-50 px-3 py-2 rounded-md">
                    <AlertTriangle className="h-4 w-4" />
                    {warning}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-slate-900">{totalCost}</div>
                <div className="text-sm text-slate-500">{price} {taxes}</div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-6 pt-4 border-t border-slate-100">
              <div>
                <span className="text-xs text-slate-500 uppercase font-bold block">Preço Mercado</span>
                <span className="text-slate-700 font-medium decoration-slate-400">{marketPrice}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase font-bold block">Seu Lucro</span>
                <span className={cn("font-bold", profit.includes("R$ 0") ? "text-slate-400" : "text-emerald-600")}>
                  {profit}
                </span>
              </div>
              <div className="ml-auto">
                 <div className="flex items-center gap-1">
                   <span className="text-sm font-bold text-slate-900">Score: {score}</span>
                   <Info className="h-4 w-4 text-slate-400" />
                 </div>
                 <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                   <div className="h-full bg-primary" style={{ width: `${score * 10}%` }}></div>
                 </div>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col justify-center gap-3 min-w-[180px]">
            <Button className="w-full">
              Selecionar
            </Button>
            <Button variant="outline" className="w-full text-slate-600">
              Ver Detalhes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function WhatsAppModal() {
  const [copied, setCopied] = useState(false);
  const copyText = `Olá! Tudo bem? ✈️\n\nConsegui uma oportunidade incrível para sua viagem a Miami!\n\nEnquanto no Google Flights esse voo está saindo por R$ 18.500 na Executiva, consegui uma emissão exclusiva por apenas R$ 6.100!\n\n✅ Voo Direto AA\n✅ Classe Executiva (Flat bed)\n✅ 2 Malas de 32kg inclusas\n\nEssa tarifa é dinâmica e pode mudar a qualquer momento. Posso reservar para você?`;

  const handleCopy = () => {
    navigator.clipboard.writeText(copyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
          <MessageSquare className="mr-2 h-4 w-4" />
          Gerar WhatsApp
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Texto para o Cliente</DialogTitle>
          <DialogDescription>
            Copie e cole este texto para enviar ao cliente. O texto usa gatilhos mentais de urgência e ancoragem de preço.
          </DialogDescription>
        </DialogHeader>
        <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
          {copyText}
        </div>
        <DialogFooter className="sm:justify-between items-center">
          <div className="text-xs text-slate-500">
            *Edite os valores se necessário antes de enviar.
          </div>
          <Button onClick={handleCopy} className="min-w-[120px]">
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" /> Copiado
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" /> Copiar
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
