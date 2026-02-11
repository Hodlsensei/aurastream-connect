import { Coins, Zap, Crown, Star } from "lucide-react";

const packages = [
  { tokens: 100, price: "$9.99", icon: Coins, popular: false, bonus: "" },
  { tokens: 500, price: "$39.99", icon: Zap, popular: true, bonus: "+50 bonus" },
  { tokens: 1000, price: "$69.99", icon: Star, popular: false, bonus: "+150 bonus" },
  { tokens: 5000, price: "$299.99", icon: Crown, popular: false, bonus: "+1000 bonus" },
];

const TokenShop = () => (
  <div className="min-h-screen px-6 py-8">
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold font-display">
        Buy <span className="text-primary">Tokens</span>
      </h1>
      <p className="mt-2 text-muted-foreground">Power your experience with tokens</p>
    </div>

    <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
      {packages.map((pkg) => (
        <div
          key={pkg.tokens}
          className={`relative rounded-xl border p-6 transition-all hover:scale-[1.02] ${
            pkg.popular
              ? "border-primary glow-border shadow-gold"
              : "border-border bg-card"
          }`}
        >
          {pkg.popular && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-gold rounded-full px-3 py-0.5 text-xs font-bold text-primary-foreground">
              Most Popular
            </span>
          )}
          <pkg.icon className="mb-4 h-8 w-8 text-primary" />
          <p className="text-3xl font-bold">{pkg.tokens.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">tokens</p>
          {pkg.bonus && <p className="mt-1 text-xs text-primary font-medium">{pkg.bonus}</p>}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-bold">{pkg.price}</span>
            <button className="gradient-gold rounded-lg px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition-opacity hover:opacity-90">
              Buy
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default TokenShop;
