"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/rent";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setError(data?.message || "Unable to log in with those credentials.");
      return;
    }

    router.replace(redirectTo);
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-surface-bright px-6 py-8 md:px-12 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed via-white to-secondary-fixed opacity-80" />
      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-[1fr_0.85fr]">
        <section className="hidden bg-primary p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <span className="material-symbols-outlined">directions_car</span>
            </div>
            <div>
              <p className="text-lg font-black">Rental-drive</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Customer access</p>
            </div>
          </Link>

          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest">
              Members unlock booking
            </span>
            <h1 className="text-4xl font-black leading-tight">Log in with the account you created.</h1>
            <p className="text-sm leading-6 text-white/70">
              New customer accounts are now created through the app backend. Use your signup email and password to access cars, services, and account details.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-black">10</p><p className="text-[10px] uppercase opacity-70">Fleet</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-black">20%</p><p className="text-[10px] uppercase opacity-70">Promo</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-black">24/7</p><p className="text-[10px] uppercase opacity-70">Support</p></div>
          </div>
        </section>

        <section className="p-6 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-sm font-bold text-on-surface-variant hover:text-primary">Back to preview</Link>
            <Link href="/signup" className="text-sm font-black text-secondary hover:underline">Create account</Link>
          </div>

          <div className="mx-auto max-w-md">
            <h2 className="text-3xl font-black text-primary">Customer Login</h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">Enter the email and password from your created customer account.</p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Email</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-secondary/30"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Password</label>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-secondary/30"
                  type="password"
                  placeholder="Your password"
                  autoComplete="current-password"
                  required
                />
              </div>

              {error && <p className="rounded-2xl bg-error-container px-4 py-3 text-xs font-bold text-on-error-container">{error}</p>}

              <button disabled={isSubmitting} type="submit" className="w-full rounded-2xl bg-gradient-to-r from-primary-container to-secondary px-6 py-4 text-sm font-black text-white shadow-lg transition-transform hover:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Logging in..." : "Login and Continue"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading login...</div>}>
      <LoginContent />
    </Suspense>
  );
}
