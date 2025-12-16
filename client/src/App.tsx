import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import SearchPage from "@/pages/Search";
import CRMPage from "@/pages/CRM";
import AlertsPage from "@/pages/Alerts";
import ResultsPage from "@/pages/Results";
import SettingsPage from "@/pages/Settings";
import LoginPage from "@/pages/Login";
import QuotationsPage from "@/pages/Quotations";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/" component={Dashboard} />
      <Route path="/search" component={SearchPage} />
      <Route path="/results" component={ResultsPage} />
      <Route path="/quotations" component={QuotationsPage} />
      <Route path="/crm" component={CRMPage} />
      <Route path="/alerts" component={AlertsPage} />
      <Route path="/settings" component={SettingsPage} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
