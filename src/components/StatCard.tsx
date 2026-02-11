import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  positive?: boolean;
}

const StatCard = ({ label, value, change, icon: Icon, positive }: StatCardProps) => (
  <div className="rounded-xl border border-border bg-card p-5 glow-border fade-in">
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <Icon className="h-5 w-5 text-primary/60" />
    </div>
    <p className="mt-2 text-2xl font-bold">{value}</p>
    {change && (
      <p className={`mt-1 text-xs ${positive ? "text-success" : "text-destructive"}`}>
        {change}
      </p>
    )}
  </div>
);

export default StatCard;
