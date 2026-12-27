"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
    <div className="flex min-h-dvh md:h-dvh md:overflow-hidden flex-col justify-between bg-background text-foreground px-5 py-5 sm:px-10 sm:py-6">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-4">
        <div className="rounded-lg border border-border bg-card p-6 shadow-xs sm:p-7">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            {isLogin ? "Sign in" : "Create account"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isLogin
              ? "Enter your credentials to continue."
              : "Register an account to get started."}
          </p>

          {reason === "auth-required" && (
            <p className="mt-4 rounded-md border border-border bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
              Please sign in to access Mock Interview with AI and Job
              Application Tracker.
            </p>
          )}

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {!isLogin && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium text-foreground"
                >
                  Full name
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
                className="block text-xs font-medium text-foreground"
              >
                Email
              </label>
              <Input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-foreground"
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
                  className="block text-xs font-medium text-foreground"
                >
                  Confirm password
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

            <Button type="submit" className="w-full cursor-pointer">
              {isLogin ? "Sign in" : "Create account"}
            </Button>
          </form>

          {isLogin && demoUser && (
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <span className="truncate font-mono text-[11px]">
                {demoUser.email} / {demoUser.password}
              </span>
              <button
                type="button"
                onClick={handleFillDemo}
                className="shrink-0 font-medium text-primary hover:underline cursor-pointer"
              >
                Use demo
              </button>
            </div>
          )}

          <p className="mt-5 text-center text-xs text-muted-foreground">
            {isLogin ? (
              <>
                No account?{" "}
                <Link
                  href="/register"
                  className="font-medium text-primary hover:underline"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-medium text-primary hover:underline"
                >
                  Sign in
                </Link>
              </>
            )}
          </p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-4xl text-center text-xs text-muted-foreground">
        &copy; 2026 Interview QnA. All rights reserved.
      </footer>
    </div>
  );
}
