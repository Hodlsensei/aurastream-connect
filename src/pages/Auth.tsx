import { useState } from "react";
import { Star, Mail, Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['customer', 'model', 'affiliate']),
  dateOfBirth: z.string().refine((date) => {
    const birthDate = new Date(date);
    const age = (new Date().getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return age >= 18;
  }, 'You must be 18 or older'),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'customer' | 'model' | 'affiliate'>('customer');
  const navigate = useNavigate();
  const { login, register: registerUser } = useAuth();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: '', email: '', password: '', role: 'customer', dateOfBirth: '' },
  });

  const onLogin = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
      navigate('/');
    } catch (error) {
      // Error handled by AuthContext
    }
  };

  const onRegister = async (data: RegisterForm) => {
    try {
      await registerUser({ ...data, role });
      navigate('/');
    } catch (error) {
      // Error handled by AuthContext
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md fade-in">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center">
            <Star className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold font-display text-primary gold-glow">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLogin ? "Sign in to your account" : "Join the premium experience"}
          </p>
        </div>

        {isLogin ? (
          <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4 rounded-xl border border-border bg-card p-6">
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Email</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <input
                  {...loginForm.register('email')}
                  type="email"
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {loginForm.formState.errors.email && (
                <p className="mt-1 text-xs text-destructive">{loginForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Password</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input
                  {...loginForm.register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {loginForm.formState.errors.password && (
                <p className="mt-1 text-xs text-destructive">{loginForm.formState.errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loginForm.formState.isSubmitting}
              className="w-full gradient-gold rounded-lg py-3 font-semibold text-white shadow-gold transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loginForm.formState.isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4 rounded-xl border border-border bg-card p-6">
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Username</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <User className="h-4 w-4 text-muted-foreground" />
                <input
                  {...registerForm.register('username')}
                  type="text"
                  placeholder="username"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {registerForm.formState.errors.username && (
                <p className="mt-1 text-xs text-destructive">{registerForm.formState.errors.username.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Email</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <input
                  {...registerForm.register('email')}
                  type="email"
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {registerForm.formState.errors.email && (
                <p className="mt-1 text-xs text-destructive">{registerForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Password</label>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input
                  {...registerForm.register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {registerForm.formState.errors.password && (
                <p className="mt-1 text-xs text-destructive">{registerForm.formState.errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">Date of Birth (18+)</label>
              <input
                {...registerForm.register('dateOfBirth')}
                type="date"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none"
              />
              {registerForm.formState.errors.dateOfBirth && (
                <p className="mt-1 text-xs text-destructive">{registerForm.formState.errors.dateOfBirth.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">I am a...</label>
              <div className="grid grid-cols-3 gap-2">
                {(['customer', 'model', 'affiliate'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      registerForm.setValue('role', r);
                    }}
                    className={`rounded-lg border px-3 py-2 text-sm capitalize transition-colors ${
                      role === r
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={registerForm.formState.isSubmitting}
              className="w-full gradient-gold rounded-lg py-3 font-semibold text-white shadow-gold transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {registerForm.formState.isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline">
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;