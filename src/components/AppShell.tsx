"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

const PUBLIC_PATHS = new Set(["/", "/login", "/signup"]);

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const isPublicPage = PUBLIC_PATHS.has(pathname);

  useEffect(() => {
    let isActive = true;

    async function checkCustomerSession() {
      if (isPublicPage) {
        setIsCheckingAuth(false);
        return;
      }

      setIsCheckingAuth(true);
      const response = await fetch("/api/auth/session", { cache: "no-store" });

      if (!isActive) return;

      if (!response.ok) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }

      setIsCheckingAuth(false);
    }

    checkCustomerSession();

    return () => {
      isActive = false;
    };
  }, [isPublicPage, pathname, router]);

  if (!isPublicPage && isCheckingAuth) {
    return (
      <div className="min-h-screen bg-surface-bright flex items-center justify-center px-6">
        <div className="glass-card rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">directions_car</span>
          </div>
          <p className="text-sm font-bold text-primary">Checking your customer access...</p>
        </div>
      </div>
    );
  }

  if (isPublicPage) {
    return <main className="min-h-screen flex flex-col">{children}</main>;
  }

  return (
    <>
      <Sidebar />
      <div className="md:ml-[88px] min-h-screen flex flex-col">
        <Suspense fallback={<div className="h-16 bg-surface-bright border-b border-outline-variant/30" />}>
          <Header />
        </Suspense>
        <main className="flex-1 flex flex-col pt-16">{children}</main>
      </div>
    </>
  );
}
