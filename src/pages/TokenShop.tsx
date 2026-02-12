import { useState, useEffect } from "react";
import { Coins, Zap, Crown, Star, Loader2 } from "lucide-react";
import { tokensService, TokenPackage } from "@/services/tokens.service";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const TokenShop = () => {
  const [packages, setPackages] = useState<TokenPackage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPurchasing, setIsPurchasing] = useState<number | null>(null);
  const { user, refreshUser } = useAuth();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const data = await tokensService.getPackages();
      setPackages(data);
    } catch (err: any) {
      toast.error('Failed to load token packages');
      // Fallback to default packages if API fails
      setPackages([
        { id: 1, tokens: 100, price: 9.99, bonus: 0, popular: false },
        { id: 2, tokens: 500, price: 39.99, bonus: 50, popular: true },
        { id: 3, tokens: 1000, price: 69.99, bonus: 150, popular: false },
        { id: 4, tokens: 5000, price: 299.99, bonus: 1000, popular: false },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async (pkg: TokenPackage) => {
    if (!user) {
      toast.error('Please login to purchase tokens');
      return;
    }

    try {
      setIsPurchasing(pkg.id);
      const { paymentUrl } = await tokensService.purchaseTokens(pkg.id);
      
      // Redirect to payment gateway (CCBill/SegPay)
      window.location.href = paymentUrl;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Purchase failed';
      toast.error(message);
    } finally {
      setIsPurchasing(null);
    }
  };

  const getIcon = (tokens: number) => {
    if (tokens >= 5000) return Crown;
    if (tokens >= 1000) return Star;
    if (tokens >= 500) return Zap;
    return Coins;
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold font-display">
          Buy <span className="text-primary">Tokens</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Power your experience with tokens</p>
        {user && (
          <p className="mt-4 text-sm">
            Current Balance: <span className="font-bold text-primary">{user.tokenBalance || 0} tokens</span>
          </p>
        )}
      </div>

      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {packages.map((pkg) => {
          const Icon = getIcon(pkg.tokens);
          const isPurchasingThis = isPurchasing === pkg.id;
          
          return (
            <div
              key={pkg.id}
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
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <p className="text-3xl font-bold">{pkg.tokens.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">tokens</p>
              {pkg.bonus > 0 && (
                <p className="mt-1 text-xs text-primary font-medium">+{pkg.bonus} bonus</p>
              )}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold">${pkg.price.toFixed(2)}</span>
                <button
                  onClick={() => handlePurchase(pkg)}
                  disabled={isPurchasingThis}
                  className="gradient-gold rounded-lg px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isPurchasingThis ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Buy'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center text-xs text-muted-foreground">
        <p>Secure payment processing via CCBill</p>
        <p className="mt-1">All transactions are encrypted and secure</p>
      </div>
    </div>
  );
};

export default TokenShop;