import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Star, Mail, Lock, User } from "lucide-react";
import AgeGate from "@/components/AgeGate";
import AppSidebar from "@/components/AppSidebar";
import Landing from "./pages/Landing";
import Streams from "./pages/Streams";
import TokenShop from "./pages/TokenShop";
import Shop from "./pages/Shop";
import Subscriptions from "./pages/Subscriptions";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import ModelDashboard from "./pages/dashboard/ModelDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import AffiliateDashboard from "./pages/dashboard/AffiliateDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AuthWrapper = ({ onLogin }: { onLogin: (role: string) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("customer");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
    if (role === "admin") navigate("/dashboard/admin");
    else if (role === "model") navigate("/dashboard/model");
    else if (role === "affiliate") navigate("/dashboard/affiliate");
    else navigate("/dashboard/customer");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md fade-in">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center">
            <Star className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold font-display text-primary gold-glow">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLogin ? "Sign in to your account" : "Join the premium experience"}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
          {!isLogin && (
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Username</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <User className="h-4 w-4 text-muted-foreground" />
                <input type="text" placeholder="username" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50" />
              </div>
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-sm text-muted-foreground">Email</label>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input type="email" placeholder="you@email.com" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-muted-foreground">Password</label>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <input type="password" placeholder="••••••••" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50" />
            </div>
          </div>
          {!isLogin && (
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">I am a...</label>
              <div className="grid grid-cols-2 gap-2">
                {["customer", "model", "affiliate", "admin"].map((r) => (
                  <button key={r} type="button" onClick={() => setRole(r)}
                    className={`rounded-lg border px-3 py-2 text-sm capitalize transition-colors ${role === r ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button type="submit" className="w-full gradient-gold rounded-lg py-3 font-semibold text-primary-foreground shadow-gold transition-opacity hover:opacity-90">
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline">
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

const AppContent = () => {
  const [ageVerified, setAgeVerified] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("customer");
  const navigate = useNavigate();

  if (!ageVerified) {
    return <AgeGate onVerified={() => setAgeVerified(true)} />;
  }

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthWrapper onLogin={(r) => { setIsLoggedIn(true); setRole(r); }} />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen">
      <AppSidebar role={role} onRoleChange={setRole} onLogout={() => { setIsLoggedIn(false); navigate("/"); }} />
      <main className="flex-1 ml-60">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/streams" element={<Streams />} />
          <Route path="/tokens" element={<TokenShop />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/dashboard/customer" element={<CustomerDashboard />} />
          <Route path="/dashboard/model" element={<ModelDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/affiliate" element={<AffiliateDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
