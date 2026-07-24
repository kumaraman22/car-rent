"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [customerEmail, setCustomerEmail] = useState("Customer");

  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";
    setSearchValue(currentSearch);
  }, [searchParams]);

  useEffect(() => {
    async function loadCustomer() {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      if (!response.ok) return;

      const data = await response.json();
      setCustomerEmail(data.user?.email || "Customer");
    }

    loadCustomer();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);

    if (pathname === "/rent") {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("search", value);
      } else {
        params.delete("search");
      }
      router.replace(`/rent?${params.toString()}`);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname !== "/rent") {
      router.push(`/rent?search=${encodeURIComponent(searchValue)}`);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  };

  if (pathname === "/booking-confirmed") {
    return null;
  }

  return (
    <header className="fixed top-0 right-0 w-full md:w-[calc(100%-88px)] h-16 bg-surface/70 backdrop-blur-md border-b border-outline-variant/30 shadow-sm z-30 flex justify-between items-center px-4 md:px-12">
      <form onSubmit={handleSearchSubmit} className="flex items-center gap-stack-md flex-1">
        <div className="relative w-full max-w-xs md:max-w-md ml-10 md:ml-0">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            value={searchValue}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-full text-sm focus:ring-2 focus:ring-secondary outline-none transition-all"
            placeholder={
              pathname === "/dashboard"
                ? "Search fleet, bookings, or clients..."
                : "Search premium fleet..."
            }
            type="text"
          />
        </div>
      </form>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="flex items-center gap-3 md:gap-4">
          <button className="text-on-surface-variant hover:text-secondary transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-secondary rounded-full border-2 border-surface"></span>
          </button>
          <button className="text-on-surface-variant hover:text-secondary transition-colors">
            <span className="material-symbols-outlined">favorite</span>
          </button>
        </div>

        <div className="h-8 w-px bg-outline-variant/30"></div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-on-surface font-bold">{customerEmail}</p>
            <p className="text-[9px] text-on-surface-variant uppercase tracking-wider font-semibold">
              Customer Account
            </p>
          </div>
          <button onClick={handleLogout} className="hidden rounded-full border border-outline-variant px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-on-surface-variant transition-colors hover:border-secondary hover:text-secondary md:block">
            Logout
          </button>
          <div className="w-9 h-9 rounded-full bg-primary-fixed overflow-hidden border border-white/50 shadow-sm">
            <img
              className="w-full h-full object-cover"
              alt="Customer portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP5SdYQzZ5JR3zqsqccNeNOcQzPtDK872MyOJNKmijo6fnCiY0p6kFG71c-DmPaBou4gxTU9PE4saNC555nqZDQHx4BtpxzT3M603Lnk1PO8dzbNNO5rSaKDlG2lQqOC-6CY52gNFUx7eY8rqRyA8NVV-8lONEEhdP9Iip4Nfgz4J0FkL_ttYoMzrZI6T6cv1N6w8wg0djp6xLTgXfI1Z1R5auqt52guuCnrr8Vh00WUDXevOpPG3cjw"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
