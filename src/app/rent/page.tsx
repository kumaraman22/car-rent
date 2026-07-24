"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

type Vehicle = {
  id: string;
  name: string;
  brand: string;
  category: "Electric" | "Sedan" | "SUV" | "Luxury" | "Van";
  transmission: "Automatic" | "Manual";
  fuel: "Electric" | "Petrol" | "Premium";
  seats: number;
  specs: string;
  price: number;
  status: "Available" | "Booked" | "Maintenance";
  image: string;
  location: string;
};

const categories = ["Electric", "Sedan", "SUV", "Luxury", "Van"];

function RentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [fleet, setFleet] = useState<Vehicle[]>([]);
  const [isLoadingFleet, setIsLoadingFleet] = useState(true);
  const [fleetError, setFleetError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceLimit, setPriceLimit] = useState(500);
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState("price-asc");

  const [bookingVehicle, setBookingVehicle] = useState<Vehicle | null>(null);
  const [pickupLocation, setPickupLocation] = useState("San Francisco Int'l Airport");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    async function loadVehicles() {
      setIsLoadingFleet(true);
      setFleetError("");
      const response = await fetch("/api/vehicles", { cache: "no-store" });

      if (!response.ok) {
        setFleetError("Unable to load vehicle inventory from backend.");
        setIsLoadingFleet(false);
        return;
      }

      const data = await response.json();
      setFleet(data.vehicles || []);
      setIsLoadingFleet(false);
    }

    loadVehicles();
  }, []);

  useEffect(() => {
    const search = searchParams.get("search") || "";
    setSearchQuery(search);

    const location = searchParams.get("location");
    if (location) setPickupLocation(location);

    const pickup = searchParams.get("pickup");
    if (pickup) setPickupDate(pickup);

    const retDate = searchParams.get("return");
    if (retDate) setReturnDate(retDate);
  }, [searchParams]);

  useEffect(() => {
    const autoBook = searchParams.get("book");
    const search = searchParams.get("search") || "";

    if (autoBook !== "true" || !search || fleet.length === 0) return;

    const vehicle = fleet.find((item) =>
      `${item.brand} ${item.name}`.toLowerCase().includes(search.toLowerCase()),
    );

    if (vehicle?.status === "Available") {
      setBookingVehicle(vehicle);
    }
  }, [fleet, searchParams]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((current) =>
      current.includes(cat) ? current.filter((item) => item !== cat) : [...current, cat],
    );
  };

  const filteredFleet = useMemo(() => {
    return fleet
      .filter((car) => {
        const matchesSearch =
          `${car.brand} ${car.name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
          car.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          car.location.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(car.category);
        const matchesBrand = selectedBrand === "All Brands" || car.brand === selectedBrand;
        const matchesPrice = car.price <= priceLimit;

        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
      })
      .sort((a, b) => (sortBy === "price-desc" ? b.price - a.price : a.price - b.price));
  }, [fleet, priceLimit, searchQuery, selectedBrand, selectedCategories, sortBy]);

  const uniqueBrands = useMemo(
    () => ["All Brands", ...Array.from(new Set(fleet.map((car) => car.brand)))],
    [fleet],
  );

  const calculateTotalCost = (dailyPrice: number) => {
    if (!pickupDate || !returnDate) return dailyPrice * 3;
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return dailyPrice * diffDays;
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingVehicle) return;

    const dynamicId = `RD-${Math.floor(1000 + Math.random() * 9000)}-X`;
    const totalPaid = calculateTotalCost(bookingVehicle.price);

    const query = new URLSearchParams({
      id: dynamicId,
      car: bookingVehicle.name,
      brand: bookingVehicle.brand,
      pickup: pickupDate || "Dec 12, 2026",
      return: returnDate || "Dec 15, 2026",
      price: totalPaid.toFixed(2),
      location: pickupLocation,
    });

    router.push(`/booking-confirmed?${query.toString()}`);
  };

  return (
    <div className="flex-1 w-full px-6 md:px-12 py-10 flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-bold text-primary tracking-tight">Explore Our Premium Fleet</h2>
        <p className="text-sm text-on-surface-variant mt-1">Inventory is now loaded from the backend vehicle API.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 shrink-0">
          <div className="glass-card rounded-2xl p-6 lg:sticky lg:top-24 space-y-6">
            <h3 className="text-lg font-bold text-primary border-b border-outline-variant/30 pb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
              Filters
            </h3>

            <div>
              <label className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase block mb-3">Category</label>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="rounded border-outline text-secondary focus:ring-secondary accent-secondary"
                    />
                    <span className="text-sm text-on-surface-variant group-hover:text-secondary transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase block mb-3">
                Max Price: ${priceLimit}/day
              </label>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={priceLimit}
                onChange={(e) => setPriceLimit(Number(e.target.value))}
                className="w-full accent-secondary cursor-pointer"
              />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>$50</span><span>$500</span></div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase block mb-3">Brand</label>
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)} className="w-full bg-white border border-outline-variant rounded-xl text-sm p-3 outline-none focus:ring-2 focus:ring-secondary/20">
                {uniqueBrands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase block mb-3">Sort By</label>
              <div className="flex flex-col gap-2">
                <button onClick={() => setSortBy("price-asc")} className={`text-left text-sm py-1.5 px-3 rounded-lg transition-all ${sortBy === "price-asc" ? "bg-secondary text-white font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}>Price: Low to High</button>
                <button onClick={() => setSortBy("price-desc")} className={`text-left text-sm py-1.5 px-3 rounded-lg transition-all ${sortBy === "price-desc" ? "bg-secondary text-white font-bold" : "text-on-surface-variant hover:bg-surface-container"}`}>Price: High to Low</button>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col gap-8">
          {isLoadingFleet ? (
            <div className="p-12 glass-card rounded-3xl text-center text-on-surface-variant font-bold">Loading backend vehicle inventory...</div>
          ) : fleetError ? (
            <div className="p-12 rounded-3xl bg-error-container text-center text-on-error-container font-bold">{fleetError}</div>
          ) : filteredFleet.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white/40 backdrop-blur-md rounded-3xl border border-outline-variant/30 text-center">
              <span className="material-symbols-outlined text-[48px] text-outline/50 mb-4">search_off</span>
              <p className="text-lg font-semibold text-primary">No Vehicles Found</p>
              <p className="text-sm text-on-surface-variant mt-1">Try resetting some of your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredFleet.map((car) => (
                <div key={car.id} className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:shadow-xl hover:scale-[1.01] transition-all duration-300">
                  <div className="relative h-52 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={`${car.brand} ${car.name}`} src={car.image} />
                    <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold shadow-sm uppercase tracking-wider ${car.status === "Available" ? "bg-emerald-100 text-emerald-800" : car.status === "Booked" ? "bg-slate-100 text-slate-500" : "bg-amber-100 text-amber-800"}`}>{car.status}</span>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-primary">{car.name}</h3>
                        <p className="text-xs text-on-surface-variant">{car.brand} - {car.location}</p>
                      </div>
                      <div className="text-right"><span className="text-xl font-bold text-primary">${car.price}</span><p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">/ day</p></div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-4 border-y border-outline-variant/20 mb-6 text-xs text-on-surface-variant">
                      <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-outline">{car.category === "Electric" ? "ev_station" : "local_gas_station"}</span><span>{car.fuel}</span></div>
                      <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-outline">settings_input_component</span><span>{car.transmission}</span></div>
                      <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-outline">group</span><span>{car.seats} Seats</span></div>
                      <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-outline">speed</span><span>{car.specs}</span></div>
                    </div>

                    {car.status === "Available" ? (
                      <button onClick={() => setBookingVehicle(car)} className="mt-auto w-full py-3 rounded-xl bg-gradient-to-r from-primary-container to-secondary text-white font-bold text-sm shadow-md hover:scale-[0.98] transition-transform">Book Now</button>
                    ) : car.status === "Booked" ? (
                      <button disabled className="mt-auto w-full py-3 rounded-xl bg-surface-container-high text-on-surface-variant/40 font-bold text-sm cursor-not-allowed opacity-60">Unavailable</button>
                    ) : (
                      <button disabled className="mt-auto w-full py-3 rounded-xl bg-surface-container-high text-amber-800/50 font-bold text-sm cursor-not-allowed opacity-60">In Maintenance</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {bookingVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setBookingVehicle(null)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="relative w-full max-w-lg glass-card border border-white/40 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-primary">Confirm Your Booking</h3>
                <p className="text-xs text-on-surface-variant">Complete details for {bookingVehicle.brand} {bookingVehicle.name}</p>
              </div>
              <button onClick={() => setBookingVehicle(null)} className="text-on-surface-variant hover:text-secondary p-1"><span className="material-symbols-outlined">close</span></button>
            </div>

            <div className="flex gap-4 p-3 bg-surface-container-low rounded-2xl border border-outline-variant/30">
              <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0"><img className="w-full h-full object-cover" src={bookingVehicle.image} alt={bookingVehicle.name} /></div>
              <div>
                <p className="text-sm font-bold text-primary">{bookingVehicle.brand} {bookingVehicle.name}</p>
                <p className="text-xs text-on-surface-variant">{bookingVehicle.specs} - {bookingVehicle.transmission}</p>
                <p className="text-xs text-secondary font-bold mt-1">${bookingVehicle.price} / day</p>
              </div>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Pickup Location</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">location_on</span>
                  <input required value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} className="w-full pl-9 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary transition-all outline-none" placeholder="Enter Airport, Hotel or City" type="text" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Pickup Date</label><input required value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary transition-all outline-none" type="date" /></div>
                <div className="space-y-1"><label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Return Date</label><input required value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-secondary transition-all outline-none" type="date" /></div>
              </div>

              {pickupDate && returnDate && (
                <div className="flex justify-between items-center py-3 border-t border-dashed border-outline-variant mt-2">
                  <span className="text-xs text-on-surface-variant font-medium">Estimated Total:</span>
                  <span className="text-lg font-black text-primary">${calculateTotalCost(bookingVehicle.price).toFixed(2)}</span>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setBookingVehicle(null)} className="flex-1 py-3 rounded-xl border border-outline text-primary font-bold text-sm hover:bg-surface-container transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary-container to-secondary text-white font-bold text-sm hover:scale-[0.98] transition-transform shadow-md">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Rent() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-on-surface-variant">Loading Fleet...</div>}>
      <RentContent />
    </Suspense>
  );
}
