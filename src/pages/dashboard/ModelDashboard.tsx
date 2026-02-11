import { DollarSign, Users, Video, TrendingUp, Coins, ArrowUpRight } from "lucide-react";
import StatCard from "@/components/StatCard";

const earningsData = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 1850 },
];

const ModelDashboard = () => (
  <div className="min-h-screen px-6 py-8">
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-3xl font-bold font-display">
        Creator <span className="text-primary">Studio</span>
      </h1>
      <button className="gradient-gold flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-gold">
        <Video className="h-4 w-4" /> Go Live
      </button>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <StatCard label="Total Earnings" value="$3,050" icon={DollarSign} change="+18% vs last month" positive />
      <StatCard label="Followers" value="8,234" icon={Users} change="+342 this week" positive />
      <StatCard label="Stream Hours" value="126h" icon={Video} />
      <StatCard label="Tips Received" value="14,500" icon={Coins} change="+2,100 this week" positive />
    </div>

    <div className="grid gap-6 lg:grid-cols-2">
      {/* Payout */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-lg font-semibold">Payout Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Available Balance</span>
            <span className="text-lg font-bold text-primary">$1,850.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Pending</span>
            <span className="text-sm">$320.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Last Payout</span>
            <span className="text-sm">$1,200.00 — Jan 31</span>
          </div>
          <button className="mt-2 w-full rounded-lg border border-primary bg-primary/10 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors">
            Request Payout
          </button>
        </div>
      </div>

      {/* Recent tips */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-lg font-semibold">Recent Tips</h2>
        <div className="space-y-3">
          {[
            { from: "user_king99", amount: 500, time: "2 min ago" },
            { from: "diamondFan", amount: 200, time: "15 min ago" },
            { from: "nightOwl42", amount: 1000, time: "1 hour ago" },
            { from: "luxLover", amount: 100, time: "3 hours ago" },
          ].map((tip, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
              <span className="text-sm">{tip.from}</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                <Coins className="h-3 w-3" /> {tip.amount}
                <ArrowUpRight className="h-3 w-3 text-success" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default ModelDashboard;
