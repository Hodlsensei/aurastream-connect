import { useState } from "react";
import { Shield } from "lucide-react";

interface AgeGateProps {
  onVerified: () => void;
}

const AgeGate = ({ onVerified }: AgeGateProps) => {
  const [declining, setDeclining] = useState(false);

  if (declining) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <div className="text-center fade-in">
          <p className="text-xl text-muted-foreground">You must be 18+ to access this site.</p>
          <button
            onClick={() => setDeclining(false)}
            className="mt-6 text-sm text-primary hover:underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="text-center fade-in max-w-md px-6">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="mb-2 text-3xl font-bold font-display gold-glow text-primary">
          Age Verification
        </h1>
        <p className="mb-8 text-muted-foreground leading-relaxed">
          This website contains age-restricted content. By entering, you confirm you are at least
          <span className="text-primary font-semibold"> 18 years old</span>.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={onVerified}
            className="gradient-gold rounded-lg px-8 py-3 font-semibold text-primary-foreground transition-all hover:opacity-90 shadow-gold"
          >
            I am 18 or older — Enter
          </button>
          <button
            onClick={() => setDeclining(true)}
            className="rounded-lg border border-border px-8 py-3 font-medium text-muted-foreground transition-colors hover:bg-secondary"
          >
            I am under 18
          </button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground/60">
          By entering, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default AgeGate;
