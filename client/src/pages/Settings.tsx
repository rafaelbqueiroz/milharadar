import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Globe, 
  Save, 
  Upload,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface AgencySettings {
  id: number;
  agencyName: string;
  whatsapp: string;
  email: string;
  website: string | null;
  markupPercent: string;
  serviceFee: string;
  dollarBuffer: string;
  smilesCpm: string;
  latamCpm: string;
  tudoazulCpm: string;
}

export default function SettingsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: settings } = useQuery<AgencySettings>({
    queryKey: ["/api/settings"],
  });

  const [generalForm, setGeneralForm] = useState({
    agencyName: "",
    whatsapp: "",
    email: "",
    website: "",
  });

  const [pricingForm, setPricingForm] = useState({
    markupPercent: "",
    serviceFee: "",
    dollarBuffer: "",
    smilesCpm: "",
    latamCpm: "",
    tudoazulCpm: "",
  });

  useEffect(() => {
    if (settings) {
      setGeneralForm({
        agencyName: settings.agencyName,
        whatsapp: settings.whatsapp,
        email: settings.email,
        website: settings.website || "",
      });
      setPricingForm({
        markupPercent: settings.markupPercent,
        serviceFee: settings.serviceFee,
        dollarBuffer: settings.dollarBuffer,
        smilesCpm: settings.smilesCpm,
        latamCpm: settings.latamCpm,
        tudoazulCpm: settings.tudoazulCpm,
      });
    }
  }, [settings]);

  const updateSettingsMutation = useMutation({
    mutationFn: async (data: Partial<AgencySettings>) => {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update settings");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Configurações atualizadas!",
        description: "As alterações foram salvas com sucesso.",
      });
    },
  });

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettingsMutation.mutate(generalForm);
  };

  const handlePricingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettingsMutation.mutate(pricingForm);
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-4xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Configurações
          </h1>
          <p className="text-slate-500 mt-1">
            Gerencie sua agência, precificação e integrações.
          </p>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-5 lg:w-[750px]">
            <TabsTrigger value="general">Geral</TabsTrigger>
            <TabsTrigger value="pricing">Precificação</TabsTrigger>
            <TabsTrigger value="integrations">Integrações</TabsTrigger>
            <TabsTrigger value="subscription">Assinatura</TabsTrigger>
            <TabsTrigger value="notifications">Notificações</TabsTrigger>
          </TabsList>

          {/* GENERAL SETTINGS */}
          <TabsContent value="general" className="mt-6 space-y-6">
            <form onSubmit={handleGeneralSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Perfil da Agência</CardTitle>
                  <CardDescription>
                    Essas informações aparecerão nos orçamentos (PDF/WhatsApp) enviados aos clientes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24 border-2 border-slate-100">
                      <AvatarFallback className="bg-slate-100 text-slate-400 text-2xl font-bold">
                        {generalForm.agencyName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'LG'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" type="button">
                        <Upload className="mr-2 h-4 w-4" /> Alterar Logo
                      </Button>
                      <p className="text-xs text-slate-500">
                        Recomendado: 400x400px, PNG transparente.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Nome da Agência</Label>
                      <Input
                        data-testid="input-agency-name"
                        value={generalForm.agencyName}
                        onChange={(e) => setGeneralForm({ ...generalForm, agencyName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>WhatsApp de Contato</Label>
                      <Input
                        data-testid="input-whatsapp"
                        value={generalForm.whatsapp}
                        onChange={(e) => setGeneralForm({ ...generalForm, whatsapp: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email de Suporte</Label>
                      <Input
                        data-testid="input-email"
                        type="email"
                        value={generalForm.email}
                        onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Website (Opcional)</Label>
                      <Input
                        data-testid="input-website"
                        value={generalForm.website}
                        onChange={(e) => setGeneralForm({ ...generalForm, website: e.target.value })}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end p-4">
                  <Button type="submit" data-testid="button-save-general" disabled={updateSettingsMutation.isPending}>
                    <Save className="mr-2 h-4 w-4" /> 
                    {updateSettingsMutation.isPending ? "Salvando..." : "Salvar Alterações"}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>

          {/* PRICING SETTINGS */}
          <TabsContent value="pricing" className="mt-6 space-y-6">
            <form onSubmit={handlePricingSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Regras de Precificação</CardTitle>
                  <CardDescription>
                    Defina como o sistema calcula o preço final para o cliente.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Markup Padrão (%)</Label>
                        <p className="text-sm text-slate-500">
                          Margem de lucro aplicada sobre o custo da emissão (milhas ou dinheiro).
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          data-testid="input-markup"
                          type="number"
                          step="0.01"
                          className="w-24 text-right"
                          value={pricingForm.markupPercent}
                          onChange={(e) => setPricingForm({ ...pricingForm, markupPercent: e.target.value })}
                        />
                        <span className="text-slate-500 font-medium">%</span>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Taxa de Serviço Fixa (R$)</Label>
                        <p className="text-sm text-slate-500">
                          Valor fixo adicionado a cada emissão, independente do valor.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium">R$</span>
                        <Input
                          data-testid="input-service-fee"
                          type="number"
                          step="0.01"
                          className="w-24 text-right"
                          value={pricingForm.serviceFee}
                          onChange={(e) => setPricingForm({ ...pricingForm, serviceFee: e.target.value })}
                        />
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Cotação Dólar (Buffer)</Label>
                        <p className="text-sm text-slate-500">
                          Margem de segurança adicionada à cotação oficial do dólar.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-medium">+</span>
                        <Input
                          data-testid="input-dollar-buffer"
                          type="number"
                          step="0.01"
                          className="w-24 text-right"
                          value={pricingForm.dollarBuffer}
                          onChange={(e) => setPricingForm({ ...pricingForm, dollarBuffer: e.target.value })}
                        />
                        <span className="text-slate-500 font-medium">R$</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end p-4">
                  <Button type="submit" data-testid="button-save-pricing" disabled={updateSettingsMutation.isPending}>
                    <Save className="mr-2 h-4 w-4" /> 
                    {updateSettingsMutation.isPending ? "Atualizando..." : "Atualizar Regras"}
                  </Button>
                </CardFooter>
              </Card>
            </form>

            <form onSubmit={handlePricingSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Custo do Milheiro (CPM)</CardTitle>
                  <CardDescription>
                    Defina o custo médio de aquisição de 1.000 milhas para cálculo de lucro.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                        Smiles (GOL)
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-500 font-medium">R$</span>
                        <Input
                          data-testid="input-smiles-cpm"
                          className="pl-9"
                          type="number"
                          step="0.01"
                          value={pricingForm.smilesCpm}
                          onChange={(e) => setPricingForm({ ...pricingForm, smilesCpm: e.target.value })}
                        />
                      </div>
                      <p className="text-[10px] text-slate-500">Médio mercado: R$ 15,20</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-600"></span>
                        LATAM Pass
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-500 font-medium">R$</span>
                        <Input
                          data-testid="input-latam-cpm"
                          className="pl-9"
                          type="number"
                          step="0.01"
                          value={pricingForm.latamCpm}
                          onChange={(e) => setPricingForm({ ...pricingForm, latamCpm: e.target.value })}
                        />
                      </div>
                      <p className="text-[10px] text-slate-500">Médio mercado: R$ 24,50</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                        TudoAzul
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-500 font-medium">R$</span>
                        <Input
                          data-testid="input-tudoazul-cpm"
                          className="pl-9"
                          type="number"
                          step="0.01"
                          value={pricingForm.tudoazulCpm}
                          onChange={(e) => setPricingForm({ ...pricingForm, tudoazulCpm: e.target.value })}
                        />
                      </div>
                      <p className="text-[10px] text-slate-500">Médio mercado: R$ 17,90</p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end p-4">
                  <Button type="submit" data-testid="button-save-cpm" disabled={updateSettingsMutation.isPending}>
                    <Save className="mr-2 h-4 w-4" /> Salvar CPM
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>

          {/* INTEGRATIONS SETTINGS */}
          <TabsContent value="integrations" className="mt-6 space-y-6">
            <div className="grid gap-6">
              <IntegrationCard 
                name="Smiles"
                status="connected"
                type="Milhas"
                description="Conexão estável. Última sincronização há 5 minutos."
              />
              <IntegrationCard 
                name="LATAM Pass"
                status="connected"
                type="Milhas"
                description="Conexão estável. Última sincronização há 12 minutos."
              />
              <IntegrationCard 
                name="TudoAzul"
                status="error"
                type="Milhas"
                description="Erro de autenticação. Verifique suas credenciais."
              />
              <IntegrationCard 
                name="Duffel"
                status="connected"
                type="Pagante (GDS)"
                description="API NDC conectada. Acesso a 300+ companhias aéreas."
              />
            </div>
          </TabsContent>

          {/* SUBSCRIPTION SETTINGS */}
          <TabsContent value="subscription" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Plano Atual</CardTitle>
                    <CardDescription>Gerencie sua assinatura e faturamento.</CardDescription>
                  </div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-sm px-3 py-1">PRO</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">MilhaRadar PRO</p>
                      <p className="text-sm text-slate-500">R$ 297,00 / mês</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Gerenciar Pagamento</Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-500 uppercase">Buscas Mensais</span>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">1.250 <span className="text-sm font-normal text-slate-400">/ Ilimitado</span></p>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1"><div className="h-full bg-emerald-500 w-[20%] rounded-full"></div></div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-500 uppercase">Alertas Ativos</span>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">12 <span className="text-sm font-normal text-slate-400">/ 50</span></p>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1"><div className="h-full bg-blue-500 w-[24%] rounded-full"></div></div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-500 uppercase">Clientes CRM</span>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">58 <span className="text-sm font-normal text-slate-400">/ 100</span></p>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1"><div className="h-full bg-purple-500 w-[58%] rounded-full"></div></div>
                  </div>
                </div>

                <div className="border-t pt-4">
                   <h4 className="text-sm font-bold text-slate-900 mb-3">Planos Disponíveis</h4>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="border rounded-lg p-4 opacity-60">
                         <div className="font-bold text-slate-700">Starter</div>
                         <div className="text-sm text-slate-500">R$ 147/mês</div>
                         <Button variant="ghost" size="sm" className="w-full mt-2" disabled>Downgrade</Button>
                      </div>
                      <div className="border-2 border-primary rounded-lg p-4 bg-primary/5 relative">
                         <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full">Seu Plano</div>
                         <div className="font-bold text-primary">PRO</div>
                         <div className="text-sm text-slate-500">R$ 297/mês</div>
                         <Button size="sm" className="w-full mt-2" disabled>Atual</Button>
                      </div>
                      <div className="border rounded-lg p-4 hover:border-slate-300 transition-colors">
                         <div className="font-bold text-slate-900">Enterprise</div>
                         <div className="text-sm text-slate-500">R$ 697/mês</div>
                         <Button variant="outline" size="sm" className="w-full mt-2">Upgrade</Button>
                      </div>
                   </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* NOTIFICATIONS SETTINGS */}
          <TabsContent value="notifications" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Preferências de Alerta</CardTitle>
                <CardDescription>
                  Escolha como você quer ser notificado sobre oportunidades.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Alertas no Navegador</Label>
                      <p className="text-sm text-slate-500">
                        Receba pop-ups quando estiver com a plataforma aberta.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Resumo Diário por Email</Label>
                      <p className="text-sm text-slate-500">
                        Receba um email matinal com as melhores oportunidades do dia.
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Notificações WhatsApp</Label>
                      <p className="text-sm text-slate-500">
                        Receba alertas urgentes diretamente no seu WhatsApp.
                      </p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

function IntegrationCard({ name, status, type, description }: any) {
  const isConnected = status === "connected";
  const isError = status === "error";

  return (
    <Card>
      <CardContent className="p-6 flex items-center justify-between">
        <div className="flex items-start gap-4">
          <div className={cn(
            "h-12 w-12 rounded-lg flex items-center justify-center",
            isConnected ? "bg-emerald-100 text-emerald-600" : isError ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"
          )}>
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              {name}
              <Badge variant="outline" className="font-normal text-xs">{type}</Badge>
            </h4>
            <p className={cn("text-sm mt-1", isError ? "text-red-600" : "text-slate-500")}>
              {description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {isConnected ? (
              <span className="flex items-center text-sm font-medium text-emerald-600">
                <CheckCircle2 className="h-4 w-4 mr-1" /> Conectado
              </span>
            ) : isError ? (
              <span className="flex items-center text-sm font-medium text-red-600">
                <AlertCircle className="h-4 w-4 mr-1" /> Erro
              </span>
            ) : (
              <span className="text-sm text-slate-400">Desconectado</span>
            )}
            <Switch checked={isConnected} />
          </div>
          <Button variant="ghost" size="icon">
            <CreditCard className="h-4 w-4 text-slate-400" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
