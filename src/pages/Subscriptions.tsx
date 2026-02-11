import { Crown, Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/forever",
    perks: ["Browse public streams", "Basic chat", "Limited tokens"],
    current: true,
  },
  {
    name: "VIP",
    price: "$19.99",
    period: "/month",
    perks: ["Unlimited private shows", "10% shop discount", "500 bonus tokens/month", "Priority support", "Exclusive content"],
    current: false,
    featured: true,
  },
  {
    name: "Diamond",
    price: "$49.99",
    period: "/month",
    perks: ["Everything in VIP", "25% shop discount", "2000 bonus tokens/month", "Direct messaging", "Custom requests", "Early access"],
    current: false,
  },
];

const Subscriptions = () => (
  <div className="min-h-screen px-6 py-8">
    <div className="mb-10 text-center">
      <h1 className="text-3xl font-bold font-display">
        <span className="text-primary">Membership</span> Tiers
      </h1>
      <p className="mt-2 text-muted-foreground">Unlock premium features with a subscription</p>
    </div>

    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`relative rounded-xl border p-6 ${
            tier.featured ? "border-primary glow-border shadow-gold" : "border-border bg-card"
          }`}
        >
          {tier.featured && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-gold rounded-full px-3 py-0.5 text-xs font-bold text-primary-foreground">
              Recommended
            </span>
          )}
          <Crown className={`mb-3 h-6 w-6 ${tier.featured ? "text-primary" : "text-muted-foreground"}`} />
          <h3 className="text-xl font-bold">{tier.name}</h3>
          <div className="mt-2">
            <span className="text-3xl font-bold">{tier.price}</span>
            <span className="text-sm text-muted-foreground">{tier.period}</span>
          </div>
          <ul className="mt-5 space-y-2">
            {tier.perks.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-3.5 w-3.5 text-primary" /> {p}
              </li>
            ))}
          </ul>
          <button
            className={`mt-6 w-full rounded-lg py-2.5 text-sm font-semibold transition-opacity ${
              tier.current
                ? "border border-border text-muted-foreground"
                : "gradient-gold text-primary-foreground shadow-gold hover:opacity-90"
            }`}
          >
            {tier.current ? "Current Plan" : "Upgrade"}
          </button>
        </div>
      ))}
    </div>
  </div>
);

export default Subscriptions;
