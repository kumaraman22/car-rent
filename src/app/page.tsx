"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Vehicle = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  status: string;
  image: string;
  location: string;
};

export default function Home() {
  const [promoCars, setPromoCars] = useState<Vehicle[]>([]);
  const [isLoadingCars, setIsLoadingCars] = useState(true);

  useEffect(() => {
    async function loadAvailableCars() {
      const response = await fetch("/api/vehicles/available", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        setPromoCars((data.vehicles || []).slice(0, 3));
      }
      setIsLoadingCars(false);
    }

    loadAvailableCars();
  }, []);

  return (
    <div className="min-h-screen bg-surface-bright overflow-hidden">
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-container to-secondary text-white shadow-md">
            <span className="material-symbols-outlined">directions_car</span>
          </div>
          <div>
            <p className="text-lg font-black text-primary">Rental-drive</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">US premium car rentals</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/login" className="rounded-full px-5 py-2 text-sm font-bold text-primary hover:bg-surface-container">Login</Link>
          <Link href="/signup" className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white shadow-md hover:opacity-90">Sign Up</Link>
        </div>
      </header>

      <main>
        <section className="relative px-6 pb-16 pt-8 md:px-12 md:pb-24 md:pt-14">
          <div className="absolute left-1/2 top-12 -z-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary-fixed via-white to-secondary-fixed blur-3xl opacity-80" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div className="max-w-3xl space-y-7">
              <span className="inline-flex rounded-full bg-primary-fixed px-4 py-2 text-xs font-black uppercase tracking-widest text-on-primary-fixed">Summer promo - save up to 20% on weekly rentals</span>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-primary md:text-6xl">Browse premium cars first. Book after customer login.</h1>
              <p className="max-w-2xl text-base leading-7 text-on-surface-variant md:text-lg">
                See promotions, available cars, airport pickup options, and service benefits. Car previews now come from the backend inventory API.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-container to-secondary px-7 py-4 text-sm font-black text-white shadow-lg transition-transform hover:scale-[0.99]">
                  Customer Login
                  <span className="material-symbols-outlined text-[18px]">login</span>
                </Link>
                <Link href="/signup" className="inline-flex items-center justify-center rounded-2xl border border-outline-variant bg-white/70 px-7 py-4 text-sm font-black text-primary backdrop-blur-md hover:bg-white">Create Account</Link>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-5 shadow-2xl">
              <div className="overflow-hidden rounded-[1.5rem] bg-surface-container-high">
                <img
                  src={promoCars[0]?.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuCwIl5UWQenz_9w7fGunDIJCpIrF9rJZhzCOyztPkMyFckA-b02eMCtkgQdG2XiiNmFNEmJKom5IZCK5N940OHTfxkmssv8fsBBnmZh4LmEh6KDMsmF845iarCwV1lR_ZLZ9LzOYMd_Suny_Zu-rUpjhDBHZDZQ3EbURMvOQgSnXBY6O8AlaVwa7oLZgSe734KquEfA26mQAgJBiMo165d8cqSdN2Z-EVx1kJJET4lb9J_xXBevvVMz8g"}
                  alt="Rental-drive premium vehicle preview"
                  className="h-[320px] w-full object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/70 p-3"><p className="text-xl font-black text-primary">{promoCars.length || "--"}</p><p className="text-[10px] font-bold uppercase text-on-surface-variant">Available</p></div>
                <div className="rounded-2xl bg-white/70 p-3"><p className="text-xl font-black text-secondary">24/7</p><p className="text-[10px] font-bold uppercase text-on-surface-variant">Support</p></div>
                <div className="rounded-2xl bg-white/70 p-3"><p className="text-xl font-black text-primary">API</p><p className="text-[10px] font-bold uppercase text-on-surface-variant">Powered</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low px-6 py-14 md:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-secondary">Backend preview</p>
              <h2 className="mt-2 text-3xl font-black text-primary">Available cars on the front page</h2>
              <p className="mt-2 max-w-xl text-sm text-on-surface-variant">Guests can view live backend availability here. Booking actions are unlocked only after login.</p>
            </div>
            <Link href="/login" className="text-sm font-black text-secondary hover:underline">Login to book <span className="material-symbols-outlined align-middle text-[16px]">arrow_forward</span></Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {isLoadingCars ? (
              <div className="md:col-span-3 rounded-3xl bg-white p-8 text-center text-sm font-bold text-on-surface-variant shadow-md">Loading available vehicles from backend...</div>
            ) : promoCars.length === 0 ? (
              <div className="md:col-span-3 rounded-3xl bg-white p-8 text-center text-sm font-bold text-on-surface-variant shadow-md">No available vehicles found in backend inventory.</div>
            ) : (
              promoCars.map((car) => (
                <article key={car.id} className="overflow-hidden rounded-3xl border border-outline-variant/30 bg-white shadow-md">
                  <div className="relative h-52 overflow-hidden">
                    <img src={car.image} alt={`${car.brand} ${car.name}`} className="h-full w-full object-cover" />
                    <span className="absolute left-4 top-4 rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-800">Available now</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-black text-primary">{car.brand} {car.name}</h3>
                        <p className="text-xs font-semibold text-on-surface-variant">{car.category} - {car.location}</p>
                      </div>
                      <p className="text-sm font-black text-secondary">${car.price}/day</p>
                    </div>
                    <div className="mt-5 rounded-2xl bg-surface-container-low p-3 text-center text-xs font-bold text-on-surface-variant">Sign in to see full details and reserve this vehicle.</div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
