"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, password }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setError(data?.message || "Unable to create account.");
      return;
    }

    router.replace("/rent");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-surface-bright px-6 py-8 md:px-12 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed via-white to-secondary-fixed opacity-80" />
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid lg:grid-cols-[0.9fr_1fr]">
        <section className="bg-primary p-8 text-white md:p-10">
          <Link href="/" className="mb-12 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <span className="material-symbols-outlined">person_add</span>
            </div>
            <div>
              <p className="text-lg font-black">Rental-drive</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">New customer signup</p>
            </div>
          </Link>
          <h1 className="text-3xl font-black leading-tight md:text-4xl">Create your customer profile before booking.</h1>
          <p className="mt-4 text-sm leading-6 text-white/70">
            This form now creates a backend customer account. You can immediately log in later using the same email and password.
          </p>
        </section>

        <section className="p-6 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-sm font-bold text-on-surface-variant hover:text-primary">Back to preview</Link>
            <Link href="/login" className="text-sm font-black text-secondary hover:underline">Already have login?</Link>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Full name</label>
              <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary/30" placeholder="Aman Sharma" autoComplete="name" required />
            </div>
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Email</label>
              <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary/30" type="email" placeholder="you@example.com" autoComplete="email" required />
            </div>
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Phone</label>
              <input value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary/30" placeholder="+1 555 010 2026" autoComplete="tel" required />
            </div>
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Password</label>
              <input value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-secondary/30" type="password" placeholder="Minimum 6 characters" autoComplete="new-password" required />
            </div>

            {error && <p className="rounded-2xl bg-error-container px-4 py-3 text-xs font-bold text-on-error-container">{error}</p>}

            <button disabled={isSubmitting} type="submit" className="w-full rounded-2xl bg-gradient-to-r from-primary-container to-secondary px-6 py-4 text-sm font-black text-white shadow-lg transition-transform hover:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? "Creating account..." : "Create Account and Continue"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
