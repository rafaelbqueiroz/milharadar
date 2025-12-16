import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Plane, Lock, ArrowRight } from "lucide-react";
import logoUrl from "@assets/generated_images/minimalist_radar_plane_logo_icon.png";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex flex-col items-center animate-in fade-in zoom-in duration-500">
        <div className="h-16 w-16 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-4">
          <img src={logoUrl} alt="MilhaRadar" className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
          MilhaRadar <span className="text-primary">PRO</span>
        </h1>
        <p className="text-slate-500 text-sm mt-1">Plataforma de Inteligência para Agentes</p>
      </div>

      <Card className="w-full max-w-md border-none shadow-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Bem-vindo de volta</CardTitle>
          <CardDescription className="text-center">
            Digite suas credenciais para acessar o painel
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="agente@exemplo.com" type="email" required className="h-11" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <a href="#" className="text-xs text-primary hover:underline">Esqueceu a senha?</a>
              </div>
              <Input id="password" type="password" required className="h-11" />
            </div>
            <Button className="w-full h-11 text-base shadow-lg shadow-primary/25" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Acessando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Entrar na Plataforma <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-b-xl border-t border-slate-100 dark:border-slate-800">
          <div className="text-center text-sm text-slate-500">
            Ainda não tem conta? <a href="#" className="text-primary font-semibold hover:underline">Solicitar acesso</a>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <Lock className="h-3 w-3" /> Ambiente Seguro e Criptografado
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
