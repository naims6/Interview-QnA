"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/context/AuthContext";
import { DEMO_USERS } from "@/data/demo-users";

interface AuthFormProps {
  mode: "login" | "register";
}

function getSafeRedirect(target: string | null): string {
  if (!target || !target.startsWith("/") || target.startsWith("//")) {
    return "/";
  }
  return target;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, register } = useAuth();

  const isLogin = mode === "login";
  const reason = searchParams.get("reason");
  const redirectTo = getSafeRedirect(searchParams.get("redirect"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const demoUser = DEMO_USERS[0];

  const handleFillDemo = () => {
    if (!demoUser) return;
    setEmail(demoUser.email);
    setPassword(demoUser.password);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (isLogin) {
      const result = login(email, password);
      if (!result.ok) {
        setError(result.error ?? "Login failed.");
        return;
      }
      router.push(redirectTo);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = register(name, email, password);
    if (!result.ok) {
      setError(result.error ?? "Registration failed.");
      return;
    }
    router.push(redirectTo);
  };

  return (
    <div className="relative flex min-h-dvh md:h-dvh md:overflow-hidden flex-col justify-between bg-background text-foreground px-4 py-5 sm:px-8">
      {/* Subtle geometric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 15%, var(--primary) 0%, transparent 28%), radial-gradient(circle at 85% 85%, var(--primary) 0%, transparent 24%)",
          filter: "blur(90px)",
        }}
      />

      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portal
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-md flex-col justify-center py-4">
        <div className="rounded-2xl border border-border bg-card/95 p-6 shadow-xl backdrop-blur sm:p-8">
          <div className="mb-6 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Demo Authentication
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
              {isLogin ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isLogin
                ? "Sign in to unlock Mock Interview with AI and Job Application Tracker."
                : "Register with demo local storage to access protected workspace tools."}
            </p>
          </div>

          {reason === "auth-required" && (
            <div className="mb-4 flex items-start gap-2.5 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2.5 text-xs text-foreground">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>
                Login required to access{" "}
                <strong>Mock Interview with AI</strong> and{" "}
                <strong>Job Application Tracker</strong>.
              </span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-name"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Full Name
                </label>
                <Input
                  id="auth-name"
                  type="text"
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="auth-email"
                className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                Email
              </label>
              <Input
                id="auth-email"
                type="email"
                placeholder="demo@interviewqna.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="auth-password"
                className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                Password
              </label>
              <Input
                id="auth-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {!isLogin && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-confirm-password"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Confirm Password
                </label>
                <Input
                  id="auth-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            <Button type="submit" className="w-full cursor-pointer" size="lg">
              {isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          {isLogin && demoUser && (
            <div className="mt-4 rounded-xl border border-dashed border-border bg-muted/50 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-muted-foreground">
                  <p className="font-semibold text-foreground">Demo Account</p>
                  <p className="font-mono text-[11px]">
                    {demoUser.email} / {demoUser.password}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleFillDemo}
                  className="cursor-pointer shrink-0"
                >
                  Fill Demo
                </Button>
              </div>
            </div>
          )}

          <p className="mt-5 text-center text-xs text-muted-foreground">
            {isLogin ? (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-primary hover:underline"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-primary hover:underline"
                >
                  Sign In
                </Link>
              </>
            )}
          </p>
        </div>
      </main>

      <footer className="relative z-10 text-center text-xs text-muted-foreground">
        Frontend demo auth — no backend required
      </footer>
    </div>
  );
}
