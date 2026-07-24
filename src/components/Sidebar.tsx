"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);

  const labelClass =
    "whitespace-nowrap text-sm transition-all duration-300 " +
    (isDesktopExpanded
      ? "md:w-40 md:translate-x-0 md:opacity-100"
      : "md:w-0 md:translate-x-2 md:opacity-0");

  const wideLabelClass =
    "min-w-0 whitespace-nowrap transition-all duration-300 " +
    (isDesktopExpanded
      ? "md:w-44 md:translate-x-0 md:opacity-100"
      : "md:w-0 md:translate-x-2 md:opacity-0");

  const navItems = [
    { name: "Home", href: "/", icon: "home" },
    { name: "Rent", href: "/rent", icon: "directions_car" },
    { name: "Management", href: "/dashboard", icon: "dashboard" },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl bg-white/80 backdrop-blur-md border border-outline-variant/30 shadow-md text-primary focus:outline-none"
          aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        >
          <span className="material-symbols-outlined">{isOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar Shell */}
      <aside
        onMouseEnter={() => setIsDesktopExpanded(true)}
        onMouseMove={() => setIsDesktopExpanded(true)}
        onMouseLeave={() => setIsDesktopExpanded(false)}
        onPointerEnter={() => setIsDesktopExpanded(true)}
        onPointerMove={() => setIsDesktopExpanded(true)}
        onPointerLeave={() => setIsDesktopExpanded(false)}
        onFocus={() => setIsDesktopExpanded(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsDesktopExpanded(false);
          }
        }}
        className={`group/sidebar fixed left-0 top-0 h-screen w-[280px] ${isDesktopExpanded ? "md:w-[280px]" : "md:w-[88px]"} bg-white/75 backdrop-blur-xl border-r border-white/20 shadow-2xl flex flex-col justify-between py-8 md:py-10 px-3 z-40 overflow-hidden transition-[width,transform] duration-300 ease-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="min-w-0">
          {/* Logo Section */}
          <div className="mb-10 flex items-center gap-3 rounded-2xl px-3 py-2">
            <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-primary-container to-secondary p-2 shadow-md">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLt2kHWh1p2cht70GzMgWZUx9o1nIuaSItYD7OzyP9kwvjoDzXWyyxJWJqPicWnX6yNGDxm67u_jbtGP-rSuXLHQd3jU4HeV8uJKQZfO1YN313jqqChxoDmVR_VEp2u4CY0rxqQkggfZ9EI7IjQDZpv-lN-mDdd3iEzoNeTH24hezAuvIYVEji0XxKmcQZz2UDKfGWp76m2O4UtS6n25_ZDrRqGIbluwb8l8PoGPmexASyvAH5DHknoPWJOZ"
                alt="Rental-drive Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className={wideLabelClass}>
              <p className="text-sm font-black text-on-surface">Rental-drive</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-70">
                Premium Concierge
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={item.name}
                  onClick={() => setIsOpen(false)}
                  className={`flex h-12 items-center gap-4 rounded-2xl px-4 transition-all duration-300 ${
                    isActive
                      ? "border-l-4 border-secondary bg-gradient-to-r from-primary-fixed/50 to-transparent font-bold text-primary shadow-sm"
                      : "font-medium text-on-surface-variant hover:bg-surface-container-high/60 hover:text-primary"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined shrink-0 text-[24px] ${
                      isActive ? "text-secondary" : "text-on-surface-variant"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className={labelClass}>
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer actions inside Sidebar */}
        <div className="space-y-7 px-1">
          <button
            className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl bg-primary px-3 font-bold text-white shadow-md transition-all hover:scale-[0.98]"
            title="Contact Us"
          >
            <span className="material-symbols-outlined shrink-0 text-[22px]">contact_support</span>
            <span className={`${labelClass} ${isDesktopExpanded ? "md:w-28" : ""}`}>
              Contact Us
            </span>
          </button>

          <div className="flex items-center gap-3 rounded-2xl px-2 py-1">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-outline-variant/30 bg-surface-container-highest">
              <img
                className="h-full w-full object-cover"
                alt="Alex Sterling Headshot"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuALWpXRvC4kIIoxxFg7x4pbq9hh9W8hXUVhAot6_TLAaW5zf49wSgmD2_qHX836NNZ58RnyvQd8pJs9zi3tcraJKjsmmRApHYNrwpwg1RjRMKfbhMCaCaGXjldMb6363hkL1aNAgSepXjBU0OLsOdnMeJh7XGA4DOYOwx9hacJRtNYSqk0cTpQ6Sp0RXUdniGgFPGJ9_t-YfE_x9v5ZdfSg-0zv4yxwZbN-mOt82hs7pJO2jGBJ_cI8OA"
              />
            </div>
            <div className={wideLabelClass}>
              <p className="text-sm font-bold text-on-surface">Alex Sterling</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-secondary">
                Fleet Manager
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}


