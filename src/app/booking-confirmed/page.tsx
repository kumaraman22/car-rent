"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function BookingConfirmedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Retrieve parameters from router search state
  const id = searchParams.get("id") || "RD-7721-X";
  const car = searchParams.get("car") || "Tesla Model 3";
  const brand = searchParams.get("brand") || "Tesla";
  const pickup = searchParams.get("pickup") || "Dec 12, 2026";
  const returnDate = searchParams.get("return") || "Dec 15, 2026";
  const price = searchParams.get("price") || "285.00";
  const location = searchParams.get("location") || "San Francisco Int'l Airport";

  const [copyStatus, setCopyStatus] = useState("Copy ID");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(id);
    setCopyStatus("Copied!");
    setTimeout(() => {
      setCopyStatus("Copy ID");
    }, 2000);
  };

  return (
    <div className="flex-1 w-full px-6 md:px-12 py-10 flex flex-col items-center justify-center gap-12">
      {/* Success Header */}
      <div className="text-center flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-fixed to-secondary flex items-center justify-center shadow-lg shadow-secondary/20 animate-bounce">
          <span className="material-symbols-outlined text-white text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-primary tracking-tight">
          Your Journey Starts Here!
        </h1>
        <p className="text-sm md:text-base text-on-surface-variant max-w-lg mt-2 leading-relaxed">
          Everything is set. Your premium vehicle is being prepared for your arrival. We&apos;ve sent all the details to your inbox.
        </p>
      </div>

      {/* Booking Bento Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Vehicle Confirmation Card */}
        <div className="md:col-span-8 glass-card rounded-3xl p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden group">
          <div className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden relative shadow-sm shrink-0 bg-surface-container-high">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt={car}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIdCoI0tPNcp0wY3GJhdZWy4GHLVryED2vJoIv9Le6LhkygiWtnaWuVmwG4_qJy6JyafbEyv20r1R-qMxdPd_-VHqgnaZRNHXVfwPuMhd5S7IBxC-r7SCLZmmZSzFIHWy7A6Kgc2kSqQIq0bQ6elPzOOU7P9WD3Ca8NW49rO6HkHE-K_7ZxuQXN3bSYkCXuaZIGfpKxk21Qz49R42k8-9YVmHNvNvs0sDk5W4XLhBDNUPZOxys0EK2WA"
            />
          </div>
          <div className="flex-1 flex flex-col justify-between py-1">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold px-3 py-1 bg-emerald-100/80 text-emerald-800 rounded-full uppercase tracking-wider">
                  Confirmed
                </span>
                <button
                  onClick={copyToClipboard}
                  className="text-xs text-on-surface-variant hover:text-primary flex items-center gap-1 bg-surface-container/60 hover:bg-surface-container py-1 px-2.5 rounded-lg transition-colors border border-outline-variant/20"
                >
                  <span className="font-bold text-primary">{id}</span>
                  <span className="text-[10px] font-medium opacity-60">({copyStatus})</span>
                </button>
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary">{car}</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">{brand} Premium Series</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 text-xs text-on-surface-variant border-t border-outline-variant/20 pt-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]">calendar_today</span>
                <span className="font-semibold">{pickup} - {returnDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]">location_on</span>
                <span className="font-semibold">{location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Summary Card */}
        <div className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between border-2 border-primary-fixed/30 bg-gradient-to-b from-surface-container-lowest to-surface-container-low">
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase">Total Paid</h3>
            <div className="text-3xl font-black text-primary">${price}</div>
            <p className="text-[10px] text-on-surface-variant leading-relaxed">
              Includes complimentary concierge handover, full vehicle detailing, and local airport facility taxes.
            </p>
          </div>
          <div className="mt-6 p-3 bg-primary-fixed/20 rounded-xl border border-primary-fixed/40 flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            <span className="text-xs font-bold">Premium Shield+ Cover</span>
          </div>
        </div>

        {/* Next Steps / Instructions */}
        <div className="md:col-span-12 glass-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-2">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <h4 className="text-sm font-bold text-primary">Check Your Email</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              A digital access key, full rental agreement receipt, and instructions have been dispatched to your mailbox.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-2">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined">directions_car</span>
            </div>
            <h4 className="text-sm font-bold text-primary">Pickup Instructions</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Upon landing, head to Level 4, Zone B. Your vehicle is waiting in designated Stall #42 for contactless access.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-2">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mb-2">
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <h4 className="text-sm font-bold text-primary">24/7 Concierge Support</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Have questions or need to modify details? Chat with our premium support team anytime inside the app.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-xl flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-container to-secondary text-white font-bold text-sm shadow-md hover:scale-[1.01] transition-transform"
        >
          Manage Booking
        </button>
        <button
          onClick={() => router.push("/rent")}
          className="w-full py-4 rounded-xl border border-outline text-primary font-bold text-sm hover:bg-surface-container transition-colors"
        >
          Explore More Fleet
        </button>
        <button
          onClick={() => router.push("/")}
          className="w-full py-4 rounded-xl text-on-surface-variant font-medium text-xs hover:text-primary transition-colors text-center"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
}

export default function BookingConfirmed() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-on-surface-variant">Confirming Booking...</div>}>
      <BookingConfirmedContent />
    </Suspense>
  );
}
