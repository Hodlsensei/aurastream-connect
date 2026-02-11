import { Link } from "react-router-dom";
import { Video, Coins, ShoppingBag, Crown, Star, ArrowRight } from "lucide-react";

const features = [
  { icon: Video, title: "Live Streams", desc: "Watch and interact with creators in real-time" },
  { icon: Coins, title: "Token Economy", desc: "Tip, unlock content, and earn rewards" },
  { icon: ShoppingBag, title: "Creator Shops", desc: "Exclusive digital and physical products" },
  { icon: Crown, title: "VIP Access", desc: "Premium tiers with exclusive perks" },
];

const Landing = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div className="container relative mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold font-display text-primary gold-glow">LuxStream</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Log in
            </Link>
            <Link
              to="/auth"
              className="gradient-gold rounded-lg px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition-opacity hover:opacity-90"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </div>

      <div className="container mx-auto px-6 pb-24 pt-20 text-center">
        <div className="slide-up">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">Premium Adult Entertainment</p>
          <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight md:text-7xl gold-glow text-primary">
            Live. Connect. Indulge.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            The most exclusive streaming platform with live shows, creator storefronts, and a token-powered economy.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/streams"
              className="gradient-gold flex items-center gap-2 rounded-lg px-8 py-3.5 font-semibold text-primary-foreground shadow-gold transition-opacity hover:opacity-90"
            >
              Browse Live Streams <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/auth"
              className="rounded-lg border border-border px-8 py-3.5 font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </header>

    {/* Features */}
    <section className="border-t border-border bg-card/50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="mb-12 text-center text-3xl font-bold font-display">Why <span className="text-primary">LuxStream</span></h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6 glow-border fade-in transition-transform hover:scale-[1.02]">
              <f.icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 text-lg font-semibold font-sans">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold font-display mb-4">Ready to <span className="text-primary">Get Started?</span></h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">Join thousands of creators and fans on the most premium platform.</p>
        <Link
          to="/auth"
          className="gradient-gold inline-flex items-center gap-2 rounded-lg px-8 py-3.5 font-semibold text-primary-foreground shadow-gold"
        >
          Join Now <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
        © 2026 LuxStream. All rights reserved. 18+ Only.
      </div>
    </footer>
  </div>
);

export default Landing;
