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
  Building, 
  CreditCard, 
  Globe, 
  Bell, 
  Shield, 
  Save, 
  Upload,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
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
          <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
            <TabsTrigger value="general">Geral</TabsTrigger>
            <TabsTrigger value="pricing">Precificação</TabsTrigger>
            <TabsTrigger value="integrations">Integrações</TabsTrigger>
            <TabsTrigger value="notifications">Notificações</TabsTrigger>
          </TabsList>

          {/* GENERAL SETTINGS */}
          <TabsContent value="general" className="mt-6 space-y-6">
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
                    <AvatarFallback className="bg-slate-100 text-slate-400 text-2xl font-bold">LG</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">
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
                    <Input defaultValue="Milhas & Viagens Exclusivas" />
                  </div>
                  <div className="space-y-2">
                    <Label>WhatsApp de Contato</Label>
                    <Input defaultValue="+55 11 99999-9999" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email de Suporte</Label>
                    <Input defaultValue="contato@milhaseviagens.com.br" />
                  </div>
                  <div className="space-y-2">
                    <Label>Website (Opcional)</Label>
                    <Input defaultValue="www.milhaseviagens.com.br" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end p-4">
                <Button>
                  <Save className="mr-2 h-4 w-4" /> Salvar Alterações
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* PRICING SETTINGS */}
          <TabsContent value="pricing" className="mt-6 space-y-6">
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
                      <Input type="number" className="w-24 text-right" defaultValue="30" />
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
                      <Input type="number" className="w-24 text-right" defaultValue="150" />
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
                      <Input type="number" className="w-24 text-right" defaultValue="0.15" />
                      <span className="text-slate-500 font-medium">R$</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex justify-end p-4">
                <Button>
                  <Save className="mr-2 h-4 w-4" /> Atualizar Regras
                </Button>
              </CardFooter>
            </Card>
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
