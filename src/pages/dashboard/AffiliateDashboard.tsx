import { Link2, DollarSign, Users, TrendingUp, Copy } from "lucide-react";
import StatCard from "@/components/StatCard";
import { useState } from "react";

const AffiliateDashboard = () => {
  const [copied, setCopied] = useState(false);
  const refLink = "https://luxstream.com/ref/AFF-2026-XK9";

  const copyLink = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <h1 className="mb-6 text-3xl font-bold font-display">
        Affiliate <span className="text-primary">Dashboard</span>
      </h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard label="Total Earnings" value="$2,340" icon={DollarSign} change="+$480 this month" positive />
        <StatCard label="Referrals" value="187" icon={Users} change="+23 this week" positive />
        <StatCard label="Conversion Rate" value="12.4%" icon={TrendingUp} />
        <StatCard label="Active Links" value="5" icon={Link2} />
      </div>

      {/* Referral link */}
      <div className="rounded-xl border border-border bg-card p-5 mb-6">
        <h2 className="mb-3 text-lg font-semibold">Your Referral Link</h2>
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-muted-foreground truncate">
            {refLink}
          </div>
          <button
            onClick={copyLink}
            className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Commission history */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-lg font-semibold">Recent Commissions</h2>
        <div className="space-y-3">
          {[
            { user: "new_user_445", type: "Signup", commission: "$5.00", date: "Feb 10" },
            { user: "vip_buyer_12", type: "VIP Purchase", commission: "$12.50", date: "Feb 9" },
            { user: "token_buyer_8", type: "Token Purchase", commission: "$3.20", date: "Feb 8" },
          ].map((c, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
              <div>
                <p className="text-sm font-medium">{c.user}</p>
                <p className="text-xs text-muted-foreground">{c.type}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-primary">{c.commission}</p>
                <p className="text-xs text-muted-foreground">{c.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AffiliateDashboard;
