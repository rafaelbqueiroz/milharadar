import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Plane,
  Users,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  FileText
} from "lucide-react";
import logoUrl from "@assets/generated_images/minimalist_radar_plane_logo_icon.png";

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  href, 
  active 
}: { 
  icon: any, 
  label: string, 
  href: string, 
  active?: boolean 
}) => {
  return (
    <Link href={href} className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group",
        active 
          ? "bg-primary text-white shadow-lg shadow-primary/20" 
          : "text-slate-400 hover:text-white hover:bg-slate-800"
      )}>
        <Icon className={cn("h-5 w-5", active ? "text-white" : "text-slate-400 group-hover:text-white")} />
        {label}
    </Link>
  );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="MilhaRadar" className="h-8 w-8" />
          <span className="text-xl font-bold text-white tracking-tight font-display">
            MilhaRadar <span className="text-primary">PRO</span>
          </span>
        </div>
      </div>

      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Principal
        </div>
        <SidebarItem 
          icon={LayoutDashboard} 
          label="Visão Geral" 
          href="/" 
          active={location === "/"} 
        />
        <SidebarItem 
          icon={Search} 
          label="Nova Cotação" 
          href="/search" 
          active={location === "/search" || location.startsWith("/results")} 
        />
        <SidebarItem 
          icon={FileText} 
          label="Minhas Cotações" 
          href="/quotations" 
          active={location === "/quotations"} 
        />
        
        <div className="px-3 mt-8 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Gestão
        </div>
        <SidebarItem 
          icon={Users} 
          label="Clientes (CRM)" 
          href="/crm" 
          active={location === "/crm"} 
        />
        <SidebarItem 
          icon={Bell} 
          label="Alertas" 
          href="/alerts" 
          active={location === "/alerts"} 
        />

        <div className="px-3 mt-8 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Sistema
        </div>
        <SidebarItem 
          icon={Settings} 
          label="Configurações" 
          href="/settings" 
          active={location === "/settings"} 
        />
      </div>

      <div className="p-4 border-t border-slate-800">
        <Link href="/login">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium">
            <LogOut className="h-5 w-5" />
            Sair
          </button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-slate-900 text-white">
        <div className="flex items-center gap-2">
          <img src={logoUrl} alt="MilhaRadar" className="h-6 w-6" />
          <span className="font-bold">MilhaRadar PRO</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900">
          <div className="flex justify-end p-4">
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
              <X />
            </button>
          </div>
          {sidebarContent}
        </div>
      )}

      <div className="flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          {sidebarContent}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-6 max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
