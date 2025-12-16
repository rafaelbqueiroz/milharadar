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
  Info,
  FileText,
  Save,
  Printer,
  Download,
  Shield,
  ExternalLink,
  CreditCard,
  AlertOctagon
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
import { useToast } from "@/hooks/use-toast";

export default function ResultsPage() {
  const { toast } = useToast();

  const handleSaveQuote = () => {
    toast({
      title: "Cotação Salva!",
      description: "A cotação foi salva em 'Minhas Cotações' com ID #COT-9822.",
      duration: 3000,
    });
  };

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
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleSaveQuote}>
                <Save className="mr-2 h-4 w-4" /> Salvar
              </Button>
              <Button variant="outline" size="sm">Alterar Busca</Button>
            </div>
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
                      <div className="text-xs text-slate-500 uppercase font-bold flex items-center gap-1">
                        Custo Total
                        <Info className="h-3 w-3 text-slate-400 cursor-help" />
                      </div>
                      <div className="text-lg font-bold text-slate-900 dark:text-white">R$ 4.250</div>
                      <div className="text-[10px] text-slate-400">120k milhas (R$ 35/milheiro)</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="text-xs text-slate-500 uppercase font-bold">Preço de Venda</div>
                      <div className="text-lg font-bold text-emerald-600">R$ 6.100</div>
                      <div className="text-[10px] text-slate-400">Markup: 30% + Taxas</div>
                    </div>
                    <div className="bg-emerald-100 dark:bg-emerald-900 p-3 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      <div className="text-xs text-emerald-700 dark:text-emerald-300 uppercase font-bold">Lucro Líquido</div>
                      <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">R$ 1.850</div>
                      <div className="text-[10px] text-emerald-600/80">Margem Real: 43%</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                     <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 rounded-md">
                       <Shield className="h-3.5 w-3.5 text-blue-500" />
                       <span>Risco de Emissão: <strong>Baixo (98% Sucesso)</strong></span>
                     </div>
                     <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 rounded-md">
                       <Clock className="h-3.5 w-3.5 text-slate-500" />
                       <span>Tempo Médio: <strong>15 min</strong></span>
                     </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3 min-w-[200px]">
                  <WhatsAppModal />
                  <PDFModal />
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
            <IssuanceModal provider={provider} type={type} totalCost={totalCost} />
            <Button variant="outline" className="w-full text-slate-600">
              Ver Detalhes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function IssuanceModal({ provider, type, totalCost }: any) {
  const [step, setStep] = useState(1);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">
          Selecionar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Emissor Semi-Automático</DialogTitle>
          <DialogDescription>
            Siga os passos para concluir a emissão em {provider}.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <div className="relative mb-8">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10"></div>
            <div className="flex justify-between">
              {[1, 2, 3].map((s) => (
                <div key={s} className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                  step >= s ? "bg-primary text-white" : "bg-slate-100 text-slate-400"
                )}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex gap-3">
                <AlertOctagon className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <div className="text-sm text-amber-800">
                  <strong>Atenção:</strong> Verifique a disponibilidade em tempo real antes de cobrar o cliente. Tarifas de milhas oscilam a cada minuto.
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">Resumo da Emissão</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li className="flex justify-between"><span>Método:</span> <span className="font-medium">{type}</span></li>
                  <li className="flex justify-between"><span>Provedor:</span> <span className="font-medium">{provider}</span></li>
                  <li className="flex justify-between"><span>Custo Estimado:</span> <span className="font-medium">{totalCost}</span></li>
                </ul>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="text-center py-4">
                <ExternalLink className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-lg">Redirecionando para {provider}</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto mt-1">
                  Já preenchemos os dados da busca para você. Finalize o pagamento no site da companhia.
                </p>
              </div>
              <Button variant="outline" className="w-full gap-2 border-primary/20 bg-primary/5 text-primary hover:bg-primary/10">
                <Copy className="h-4 w-4" /> Copiar Dados do Passageiro
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="text-center py-4">
                <Check className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                <h3 className="font-bold text-lg">Emissão Concluída?</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto mt-1">
                  Registre o localizador para acompanhar no CRM e gerar o voucher do cliente.
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-500">Código Localizador (PNR)</label>
                <input type="text" placeholder="Ex: XJ9K2L" className="w-full border rounded-md p-2 font-mono uppercase text-center text-lg tracking-widest" />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <div className="flex w-full justify-between">
            <Button 
              variant="ghost" 
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Voltar
            </Button>
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>
                Próximo Passo
              </Button>
            ) : (
              <DialogClose asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Confirmar Emissão
                </Button>
              </DialogClose>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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

function PDFModal() {
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full text-slate-600 border-slate-300">
          <FileText className="mr-2 h-4 w-4" />
          Gerar PDF
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Gerar Orçamento PDF</DialogTitle>
          <DialogDescription>
            Crie um arquivo PDF profissional para enviar ao cliente.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center space-x-2 border p-3 rounded-lg cursor-pointer hover:bg-slate-50 border-primary/30 bg-primary/5">
            <div className="h-10 w-10 bg-white rounded flex items-center justify-center text-primary border border-primary/20">
              <FileText className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-slate-900">Proposta Executiva Premium.pdf</p>
                <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary">Whitelabel (PRO)</Badge>
              </div>
              <p className="text-xs text-slate-500">Com sua logomarca, sem marca d'água MilhaRadar.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 border p-3 rounded-lg cursor-pointer hover:bg-slate-50 opacity-60">
            <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center text-slate-400">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-slate-900">Versão Simplificada</p>
              <p className="text-xs text-slate-500">Apenas texto e valores básicos.</p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleGenerate} disabled={generating} className="w-full">
            {generating ? "Gerando..." : (
              <>
                <Download className="mr-2 h-4 w-4" /> Baixar PDF
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
