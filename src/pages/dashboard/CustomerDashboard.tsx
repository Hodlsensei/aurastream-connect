import { Wallet, ShoppingBag, Crown, Clock, Coins } from "lucide-react";
import StatCard from "@/components/StatCard";

const recentPurchases = [
  { item: "Exclusive Photo Set", creator: "Luna Star", tokens: 200, date: "Feb 10" },
  { item: "Private Show - 30min", creator: "Jade Moon", tokens: 500, date: "Feb 9" },
  { item: "Custom Video", creator: "Ruby Rose", tokens: 350, date: "Feb 8" },
];

const CustomerDashboard = () => (
  <div className="min-h-screen px-6 py-8">
    <h1 className="mb-6 text-3xl font-bold font-display">
      My <span className="text-primary">Dashboard</span>
    </h1>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <StatCard label="Token Balance" value="2,450" icon={Coins} change="+500 this week" positive />
      <StatCard label="Total Spent" value="12,800" icon={Wallet} />
      <StatCard label="Purchases" value="24" icon={ShoppingBag} />
      <StatCard label="Subscription" value="VIP" icon={Crown} />
    </div>

    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-lg font-semibold">Recent Activity</h2>
      <div className="space-y-3">
        {recentPurchases.map((p, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <div>
              <p className="text-sm font-medium">{p.item}</p>
              <p className="text-xs text-muted-foreground">by {p.creator}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-primary flex items-center gap-1">
                <Coins className="h-3 w-3" /> {p.tokens}
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" /> {p.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default CustomerDashboard;
