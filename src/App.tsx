import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import AgeGate from "@/components/AgeGate";
import AppSidebar from "@/components/AppSidebar";
import Index from "./pages/Index";
import Landing from "./pages/Landing";
import Streams from "./pages/Streams";
import TokenShop from "./pages/TokenShop";
import Shop from "./pages/Shop";
import Subscriptions from "./pages/Subscriptions";
import Auth from "./pages/Auth";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import ModelDashboard from "./pages/dashboard/ModelDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import AffiliateDashboard from "./pages/dashboard/AffiliateDashboard";
import NotFound from "./pages/NotFound";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const AppContent = () => {
  const { user, isLoading, logout } = useAuth();
  const [ageVerified, setAgeVerified] = useState(false);

  if (!ageVerified) {
    return <AgeGate onVerified={() => setAgeVerified(true)} />;
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen">
      <AppSidebar 
        role={user.role} 
        onRoleChange={() => {}} 
        onLogout={logout} 
      />
      <main className="flex-1 ml-60">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/streams" element={<Streams />} />
          <Route path="/tokens" element={<TokenShop />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          
          {/* Role-based dashboards */}
          <Route 
            path="/dashboard/customer" 
            element={user.role === 'customer' ? <CustomerDashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/dashboard/model" 
            element={user.role === 'model' ? <ModelDashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/dashboard/admin" 
            element={user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/dashboard/affiliate" 
            element={user.role === 'affiliate' ? <AffiliateDashboard /> : <Navigate to="/" />} 
          />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;