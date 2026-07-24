"use client";

import { useEffect, useMemo, useState } from "react";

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
const statuses = ["Available", "Booked", "Maintenance"];
const transmissions = ["Automatic", "Manual"];
const fuels = ["Electric", "Petrol", "Premium"];

export default function Dashboard() {
  const [fleet, setFleet] = useState<Vehicle[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);
  const [newCarName, setNewCarName] = useState("");
  const [newCarBrand, setNewCarBrand] = useState("");
  const [newCarCategory, setNewCarCategory] = useState<Vehicle["category"]>("Sedan");
  const [newCarStatus, setNewCarStatus] = useState<Vehicle["status"]>("Available");
  const [newCarTransmission, setNewCarTransmission] = useState<Vehicle["transmission"]>("Automatic");
  const [newCarFuel, setNewCarFuel] = useState<Vehicle["fuel"]>("Petrol");
  const [newCarSeats, setNewCarSeats] = useState(5);
  const [newCarPrice, setNewCarPrice] = useState(95);
  const [newCarLocation, setNewCarLocation] = useState("San Francisco Int'l Airport");

  async function loadVehicles() {
    setIsLoading(true);
    setError("");
    const response = await fetch("/api/vehicles", { cache: "no-store" });

    if (!response.ok) {
      setError("Unable to load backend fleet inventory.");
      setIsLoading(false);
      return;
    }

    const data = await response.json();
    setFleet(data.vehicles || []);
    setIsLoading(false);
  }

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCarName || !newCarBrand) return;

    const response = await fetch("/api/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newCarName,
        brand: newCarBrand,
        category: newCarCategory,
        transmission: newCarTransmission,
        fuel: newCarFuel,
        seats: newCarSeats,
        specs: `${newCarCategory} rental vehicle`,
        price: newCarPrice,
        status: newCarStatus,
        location: newCarLocation,
      }),
    });

    if (!response.ok) {
      setError("Unable to add vehicle to backend inventory.");
      return;
    }

    const data = await response.json();
    setFleet((current) => [data.vehicle, ...current]);
    setNewCarName("");
    setNewCarBrand("");
    setNewCarCategory("Sedan");
    setNewCarStatus("Available");
    setNewCarTransmission("Automatic");
    setNewCarFuel("Petrol");
    setNewCarSeats(5);
    setNewCarPrice(95);
    setNewCarLocation("San Francisco Int'l Airport");
    setIsAddVehicleOpen(false);
  };

  const handleStatusChange = async (vehicle: Vehicle, status: Vehicle["status"]) => {
    const response = await fetch(`/api/vehicles/${vehicle.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      setError("Unable to update vehicle status.");
      return;
    }

    const data = await response.json();
    setFleet((current) => current.map((item) => (item.id === vehicle.id ? data.vehicle : item)));
  };

  const filteredFleet = useMemo(
    () =>
      fleet.filter(
        (car) =>
          car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          car.location.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [fleet, searchQuery],
  );

  const availableCount = fleet.filter((vehicle) => vehicle.status === "Available").length;
  const bookedCount = fleet.filter((vehicle) => vehicle.status === "Booked").length;
  const maintenanceCount = fleet.filter((vehicle) => vehicle.status === "Maintenance").length;
  const averageDailyRate = fleet.length
    ? Math.round(fleet.reduce((total, vehicle) => total + vehicle.price, 0) / fleet.length)
    : 0;

  return (
    <div className="flex-1 w-full px-6 md:px-12 py-10 space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3 bg-white border border-outline-variant/30 px-4 py-2.5 rounded-full w-full max-w-md shadow-sm">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:ring-0 text-sm w-full outline-none"
            placeholder="Search backend fleet inventory..."
            type="text"
          />
        </div>
        <button onClick={() => setIsAddVehicleOpen(true)} className="bg-primary text-white px-6 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-md">
          <span className="material-symbols-outlined text-[16px]">add</span>
          Add Vehicle
        </button>
      </header>

      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-outline-variant/20 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Fleet Management</h2>
          <p className="text-sm text-on-surface-variant mt-1">Vehicles are loaded from and saved to the backend API.</p>
        </div>
        <button onClick={loadVehicles} className="px-4 py-2 bg-white border border-outline-variant/30 rounded-xl text-xs font-bold text-on-surface flex items-center gap-2 shadow-sm hover:bg-surface-container-low transition-colors">
          <span className="material-symbols-outlined text-[18px]">sync</span>
          Refresh Fleet
        </button>
      </section>

      {error && <div className="rounded-2xl bg-error-container px-5 py-4 text-sm font-bold text-on-error-container">{error}</div>}

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-2xl"><p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Vehicles</p><h3 className="text-2xl font-black text-primary">{fleet.length}</h3></div>
        <div className="glass-card p-6 rounded-2xl"><p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Available</p><h3 className="text-2xl font-black text-emerald-700">{availableCount}</h3></div>
        <div className="glass-card p-6 rounded-2xl"><p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Booked</p><h3 className="text-2xl font-black text-primary">{bookedCount}</h3></div>
        <div className="glass-card p-6 rounded-2xl"><p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Avg Daily Rate</p><h3 className="text-2xl font-black text-secondary">${averageDailyRate}</h3><p className="mt-2 text-[10px] font-bold text-on-surface-variant">Maintenance: {maintenanceCount}</p></div>
      </section>

      <section className="glass-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-outline-variant/30 bg-white/10">
          <h4 className="text-base font-bold text-primary">Backend Fleet Inventory</h4>
          <p className="text-xs text-on-surface-variant mt-1">Add vehicles here, then check the Rent page to see the same backend data.</p>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-on-surface-variant font-bold">Loading backend fleet...</div>
        ) : filteredFleet.length === 0 ? (
          <div className="p-10 text-center text-on-surface-variant font-bold">No matching vehicles found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="bg-surface-container-low/60 text-[10px] font-black uppercase tracking-wider text-on-surface-variant">
                <tr>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Class</th>
                  <th className="px-6 py-4">Rate</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {filteredFleet.map((car) => (
                  <tr key={car.id} className="hover:bg-surface-container-lowest/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 overflow-hidden rounded-xl bg-surface-container-high"><img src={car.image} alt={`${car.brand} ${car.name}`} className="h-full w-full object-cover" /></div>
                        <div><p className="font-black text-primary">{car.brand} {car.name}</p><p className="text-[10px] font-bold text-on-surface-variant">{car.id} - {car.seats} seats</p></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant font-semibold">{car.location}</td>
                    <td className="px-6 py-4 text-on-surface-variant font-semibold">{car.category}</td>
                    <td className="px-6 py-4 font-black text-primary">${car.price}/day</td>
                    <td className="px-6 py-4">
                      <select value={car.status} onChange={(event) => handleStatusChange(car, event.target.value as Vehicle["status"])} className="rounded-xl border border-outline-variant bg-white px-3 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-secondary/20">
                        {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isAddVehicleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsAddVehicleOpen(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="relative w-full max-w-2xl glass-card border border-white/40 rounded-3xl p-6 shadow-2xl z-10">
            <div className="mb-6 flex justify-between items-start">
              <div><h3 className="text-lg font-bold text-primary">Add Vehicle to Backend Fleet</h3><p className="text-xs text-on-surface-variant">This writes to the vehicle API store.</p></div>
              <button onClick={() => setIsAddVehicleOpen(false)} className="text-on-surface-variant hover:text-secondary p-1"><span className="material-symbols-outlined">close</span></button>
            </div>

            <form onSubmit={handleAddVehicle} className="grid gap-4 md:grid-cols-2">
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Brand</label><input required value={newCarBrand} onChange={(e) => setNewCarBrand(e.target.value)} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20" placeholder="e.g. Toyota" /></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Model</label><input required value={newCarName} onChange={(e) => setNewCarName(e.target.value)} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20" placeholder="e.g. Corolla" /></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Category</label><select value={newCarCategory} onChange={(e) => setNewCarCategory(e.target.value as Vehicle["category"])} className="w-full bg-white border border-outline-variant rounded-xl text-sm p-3 outline-none focus:ring-2 focus:ring-secondary/20">{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Status</label><select value={newCarStatus} onChange={(e) => setNewCarStatus(e.target.value as Vehicle["status"])} className="w-full bg-white border border-outline-variant rounded-xl text-sm p-3 outline-none focus:ring-2 focus:ring-secondary/20">{statuses.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Transmission</label><select value={newCarTransmission} onChange={(e) => setNewCarTransmission(e.target.value as Vehicle["transmission"])} className="w-full bg-white border border-outline-variant rounded-xl text-sm p-3 outline-none focus:ring-2 focus:ring-secondary/20">{transmissions.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Fuel</label><select value={newCarFuel} onChange={(e) => setNewCarFuel(e.target.value as Vehicle["fuel"])} className="w-full bg-white border border-outline-variant rounded-xl text-sm p-3 outline-none focus:ring-2 focus:ring-secondary/20">{fuels.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Seats</label><input required min="1" value={newCarSeats} onChange={(e) => setNewCarSeats(Number(e.target.value))} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20" type="number" /></div>
              <div><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Daily Rate</label><input required min="1" value={newCarPrice} onChange={(e) => setNewCarPrice(Number(e.target.value))} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20" type="number" /></div>
              <div className="md:col-span-2"><label className="mb-2 block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Location</label><input required value={newCarLocation} onChange={(e) => setNewCarLocation(e.target.value)} className="w-full px-4 py-3 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-secondary/20" placeholder="San Francisco Int'l Airport" /></div>
              <div className="md:col-span-2 flex gap-3 pt-2"><button type="button" onClick={() => setIsAddVehicleOpen(false)} className="flex-1 py-3 rounded-xl border border-outline text-primary font-bold text-sm hover:bg-surface-container transition-colors">Cancel</button><button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary-container to-secondary text-white font-bold text-sm hover:scale-[0.98] transition-transform shadow-md">Register Vehicle</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
