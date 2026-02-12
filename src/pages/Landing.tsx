import { Link } from "react-router-dom";
import { 
  Video, 
  Coins, 
  ShoppingBag, 
  Crown, 
  Star, 
  ArrowRight, 
  Play, 
  Users, 
  Shield,
  Zap,
  TrendingUp,
  Heart,
  Sparkles,
  Lock
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const features = [
  { 
    icon: Video, 
    title: "Live Streaming", 
    desc: "HD video streaming with real-time interaction, private shows, and group parties"
  },
  { 
    icon: Coins, 
    title: "Token Economy", 
    desc: "Tip creators, unlock exclusive content, and earn as you stream"
  },
  { 
    icon: ShoppingBag, 
    title: "Creator Marketplace", 
    desc: "Browse exclusive digital content, merchandise, and custom products from models"
  },
  { 
    icon: Crown, 
    title: "VIP Memberships", 
    desc: "Premium tiers with discounted tokens, exclusive shows, and priority access"
  },
];

const stats = [
  { label: "Active Creators", value: "10K+", icon: Users },
  { label: "Live Shows Daily", value: "5K+", icon: Video },
  { label: "Tokens Exchanged", value: "50M+", icon: Coins },
  { label: "Happy Members", value: "100K+", icon: Heart },
];

const membershipTiers = [
  {
    name: "Silver VIP",
    price: "$9.99",
    period: "/month",
    features: [
      "5% token discount",
      "1 free private minute/month",
      "Access to Silver-only shows",
      "VIP chat badge",
      "Priority support"
    ],
    popular: false
  },
  {
    name: "Gold VIP",
    price: "$24.99",
    period: "/month",
    features: [
      "10% token discount",
      "2 free private minutes/month",
      "Access to all exclusive shows",
      "Premium VOD library",
      "Gold badge & perks",
      "No ads"
    ],
    popular: true
  },
  {
    name: "Platinum Elite",
    price: "$49.99",
    period: "/month",
    features: [
      "15% token discount",
      "Invite-only shows",
      "Free shipping on orders",
      "VIP priority support",
      "Exclusive merchandise",
      "Early access to new creators"
    ],
    popular: false
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Create Account",
    desc: "Sign up in seconds with email verification. Age verification required (18+)."
  },
  {
    step: "2",
    title: "Purchase Tokens",
    desc: "Buy tokens securely with credit card, PayPal, or crypto. No hidden fees."
  },
  {
    step: "3",
    title: "Watch & Interact",
    desc: "Browse live streams, tip creators, unlock private shows, and shop exclusive content."
  },
  {
    step: "4",
    title: "Earn & Engage",
    desc: "Models earn tokens from tips, shows, and sales. Request payouts anytime."
  },
];

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-border">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(180_85%_55%/0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(160_75%_50%/0.1),transparent_50%)]" />
        
        {/* Navigation */}
        <div className="container relative mx-auto px-6 py-6">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Star className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 blur-xl bg-primary/30 group-hover:bg-primary/50 transition-all" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Aura<span className="text-primary">Stream</span>
              </span>
            </Link>
            
            {!user && (
              <div className="flex items-center gap-4">
                <Link 
                  to="/auth" 
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/auth"
                  className="gradient-primary rounded-lg px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-primary transition-all hover:shadow-lg hover:scale-105"
                >
                  Get Started
                </Link>
              </div>
            )}
          </nav>
        </div>

        {/* Hero Content */}
        <div className="container relative mx-auto px-6 pb-32 pt-20">
          <div className="mx-auto max-w-4xl text-center slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Premium Adult Entertainment Platform
            </div>
            
            <h1 className="mb-6 text-6xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl">
              Live. Connect.{" "}
              <span className="text-primary primary-glow">
                Indulge.
              </span>
            </h1>
            
            <p className="mx-auto mb-10 max-w-2xl text-xl text-muted-foreground leading-relaxed">
              Join the most exclusive adult streaming platform featuring live shows, 
              token-powered economy, creator storefronts, and VIP memberships.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/streams"
                className="group gradient-primary flex items-center gap-2 rounded-lg px-8 py-4 font-semibold text-primary-foreground shadow-primary transition-all hover:shadow-lg hover:scale-105"
              >
                <Play className="h-5 w-5" />
                Explore Live Streams
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/auth"
                className="group flex items-center gap-2 rounded-lg border-2 border-primary/30 bg-background/50 backdrop-blur-sm px-8 py-4 font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
              >
                Create Free Account
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative border-t border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="mb-2 flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="border-b border-border py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">
              Why Choose <span className="text-primary">AuraStream</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The complete platform for creators and fans with cutting-edge features
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="group relative overflow-hidden rounded-xl border border-border bg-gradient-card p-8 transition-all hover:border-primary/50 glow-border-hover fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-border bg-card/30 py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">How It Works</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Get started in minutes with our simple 4-step process
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item, idx) => (
              <div key={idx} className="relative text-center fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-2xl font-bold text-primary">
                    {item.step}
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                {idx < howItWorks.length - 1 && (
                  <div className="absolute right-0 top-8 hidden lg:block">
                    <ArrowRight className="h-6 w-6 text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="border-b border-border py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">
              VIP <span className="text-primary">Membership</span> Plans
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Unlock exclusive perks, discounts, and premium content with VIP access
            </p>
          </div>
          
          <div className="grid gap-8 lg:grid-cols-3">
            {membershipTiers.map((tier, idx) => (
              <div 
                key={idx}
                className={`relative overflow-hidden rounded-2xl border ${
                  tier.popular 
                    ? 'border-primary shadow-primary scale-105' 
                    : 'border-border'
                } bg-gradient-card p-8 transition-all hover:scale-105 fade-in`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {tier.popular && (
                  <div className="absolute right-4 top-4">
                    <div className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="mb-2 text-2xl font-bold">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-primary">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                </div>
                
                <ul className="mb-8 space-y-3">
                  {tier.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-primary/20 p-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/subscriptions"
                  className={`block w-full rounded-lg py-3 text-center font-semibold transition-all ${
                    tier.popular
                      ? 'gradient-primary text-primary-foreground shadow-primary hover:shadow-lg'
                      : 'border border-border bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Creators CTA */}
      <section className="border-b border-border bg-gradient-to-br from-primary/5 to-accent/5 py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <TrendingUp className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Ready to Monetize Your Content?
            </h2>
            <p className="mb-10 text-xl text-muted-foreground">
              Join thousands of creators earning through live streams, tips, private shows, 
              and exclusive content sales. Set your own prices and build your fanbase.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/auth"
                className="gradient-primary flex items-center gap-2 rounded-lg px-8 py-4 font-semibold text-primary-foreground shadow-primary transition-all hover:shadow-lg hover:scale-105"
              >
                <Star className="h-5 w-5" />
                Become a Creator
              </Link>
              <Link
                to="/auth"
                className="flex items-center gap-2 rounded-lg border-2 border-primary/30 bg-background/50 backdrop-blur-sm px-8 py-4 font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
              >
                Learn More
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="border-b border-border py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-12 text-4xl font-bold">
              Safe, Secure & <span className="text-primary">Compliant</span>
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold">Bank-Level Security</h3>
                <p className="text-sm text-muted-foreground">
                  SSL encryption, 2FA, and PCI-DSS compliance
                </p>
              </div>
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Lock className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold">Privacy Protected</h3>
                <p className="text-sm text-muted-foreground">
                  GDPR & CCPA compliant with full data control
                </p>
              </div>
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold">Fast Payouts</h3>
                <p className="text-sm text-muted-foreground">
                  Quick, reliable payouts via PayPal, bank, or crypto
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Ready to Get <span className="text-primary">Started?</span>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-muted-foreground">
            Join over 100,000 members experiencing the future of adult entertainment
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 gradient-primary rounded-lg px-10 py-4 text-lg font-semibold text-primary-foreground shadow-primary transition-all hover:shadow-lg hover:scale-105"
          >
            Create Free Account
            <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            No credit card required • 18+ only • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Star className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">AuraStream</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Premium adult streaming platform with live shows, tokens, and creator marketplace.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4 font-semibold">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/streams" className="hover:text-primary transition-colors">Live Streams</Link></li>
                <li><Link to="/shop" className="hover:text-primary transition-colors">Marketplace</Link></li>
                <li><Link to="/tokens" className="hover:text-primary transition-colors">Buy Tokens</Link></li>
                <li><Link to="/subscriptions" className="hover:text-primary transition-colors">VIP Plans</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4 font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Safety Guidelines</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4 font-semibold">Creators</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Become a Creator</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Creator Resources</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Affiliate Program</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Payout Info</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 AuraStream. All rights reserved. 18+ Only. Must be of legal age in your jurisdiction.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;