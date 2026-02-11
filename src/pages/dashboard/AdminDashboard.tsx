import { Users, DollarSign, Video, Coins, Shield, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import StatCard from "@/components/StatCard";

const pendingApprovals = [
  { name: "NewModel_2026", type: "Model Application", status: "pending" },
  { name: "user_report_44", type: "Content Report", status: "pending" },
  { name: "payout_req_112", type: "Payout Request", status: "pending" },
];

const AdminDashboard = () => (
  <div className="min-h-screen px-6 py-8">
    <div className="mb-6 flex items-center gap-3">
      <Shield className="h-7 w-7 text-primary" />
      <h1 className="text-3xl font-bold font-display">
        Admin <span className="text-primary">Panel</span>
      </h1>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <StatCard label="Total Users" value="45,231" icon={Users} change="+1,234 this month" positive />
      <StatCard label="Revenue (MTD)" value="$128,450" icon={DollarSign} change="+22% vs last month" positive />
      <StatCard label="Active Streams" value="34" icon={Video} />
      <StatCard label="Tokens in Circulation" value="2.4M" icon={Coins} />
    </div>

    <div className="grid gap-6 lg:grid-cols-2">
      {/* Pending */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <AlertTriangle className="h-4 w-4 text-primary" /> Pending Actions
        </h2>
        <div className="space-y-3">
          {pendingApprovals.map((item, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.type}</p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg bg-success/10 p-2 text-success hover:bg-success/20 transition-colors">
                  <CheckCircle className="h-4 w-4" />
                </button>
                <button className="rounded-lg bg-destructive/10 p-2 text-destructive hover:bg-destructive/20 transition-colors">
                  <XCircle className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick stats */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-lg font-semibold">Platform Health</h2>
        <div className="space-y-4">
          {[
            { label: "Active Models", value: "1,234", pct: 85 },
            { label: "Server Load", value: "42%", pct: 42 },
            { label: "Payment Success Rate", value: "99.2%", pct: 99 },
            { label: "Content Moderation Queue", value: "12 items", pct: 15 },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">{stat.label}</span>
                <span className="font-medium">{stat.value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary">
                <div
                  className="h-full rounded-full gradient-gold"
                  style={{ width: `${stat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
