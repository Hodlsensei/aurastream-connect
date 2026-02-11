import { Link, useLocation } from "react-router-dom";
import {
  Home, Video, Coins, ShoppingBag, Users, BarChart3,
  Wallet, Star, Settings, LogOut, Crown, Link2, User
} from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const roleNavs: Record<string, NavItem[]> = {
  customer: [
    { label: "Home", path: "/", icon: <Home className="h-4 w-4" /> },
    { label: "Live Streams", path: "/streams", icon: <Video className="h-4 w-4" /> },
    { label: "Buy Tokens", path: "/tokens", icon: <Coins className="h-4 w-4" /> },
    { label: "Shop", path: "/shop", icon: <ShoppingBag className="h-4 w-4" /> },
    { label: "My Dashboard", path: "/dashboard/customer", icon: <User className="h-4 w-4" /> },
    { label: "Subscriptions", path: "/subscriptions", icon: <Crown className="h-4 w-4" /> },
  ],
  model: [
    { label: "Home", path: "/", icon: <Home className="h-4 w-4" /> },
    { label: "My Dashboard", path: "/dashboard/model", icon: <BarChart3 className="h-4 w-4" /> },
    { label: "Go Live", path: "/streams", icon: <Video className="h-4 w-4" /> },
    { label: "My Store", path: "/shop", icon: <ShoppingBag className="h-4 w-4" /> },
    { label: "Earnings", path: "/dashboard/model", icon: <Wallet className="h-4 w-4" /> },
  ],
  admin: [
    { label: "Home", path: "/", icon: <Home className="h-4 w-4" /> },
    { label: "Admin Panel", path: "/dashboard/admin", icon: <Settings className="h-4 w-4" /> },
    { label: "Users", path: "/dashboard/admin", icon: <Users className="h-4 w-4" /> },
    { label: "Revenue", path: "/dashboard/admin", icon: <BarChart3 className="h-4 w-4" /> },
    { label: "Streams", path: "/streams", icon: <Video className="h-4 w-4" /> },
  ],
  affiliate: [
    { label: "Home", path: "/", icon: <Home className="h-4 w-4" /> },
    { label: "Dashboard", path: "/dashboard/affiliate", icon: <BarChart3 className="h-4 w-4" /> },
    { label: "Referral Links", path: "/dashboard/affiliate", icon: <Link2 className="h-4 w-4" /> },
    { label: "Earnings", path: "/dashboard/affiliate", icon: <Wallet className="h-4 w-4" /> },
  ],
};

interface AppSidebarProps {
  role: string;
  onRoleChange: (role: string) => void;
  onLogout: () => void;
}

const AppSidebar = ({ role, onRoleChange, onLogout }: AppSidebarProps) => {
  const location = useLocation();
  const items = roleNavs[role] || roleNavs.customer;

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-60 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-5 py-5">
        <Star className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold font-display text-primary gold-glow">LuxStream</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Role switcher (demo) */}
      <div className="border-t border-border px-3 py-3">
        <p className="mb-2 px-3 text-xs text-muted-foreground uppercase tracking-wider">Switch Role</p>
        {["customer", "model", "admin", "affiliate"].map((r) => (
          <button
            key={r}
            onClick={() => onRoleChange(r)}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm capitalize transition-colors ${
              role === r ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="border-t border-border p-3">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
