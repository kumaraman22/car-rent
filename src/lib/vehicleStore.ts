import { promises as fs } from "fs";
import path from "path";

export type VehicleCategory = "Electric" | "Sedan" | "SUV" | "Luxury" | "Van";
export type VehicleTransmission = "Automatic" | "Manual";
export type VehicleFuel = "Electric" | "Petrol" | "Premium";
export type VehicleStatus = "Available" | "Booked" | "Maintenance";

export type Vehicle = {
  id: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  transmission: VehicleTransmission;
  fuel: VehicleFuel;
  seats: number;
  specs: string;
  price: number;
  status: VehicleStatus;
  image: string;
  location: string;
  createdAt: string;
  updatedAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const vehiclesFile = path.join(dataDir, "vehicles.json");

const fallbackImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKfkqz6b3Kpb66U-6VnVDs9U6lhbfxCeUjb6lkLjKOnsntXeGRDQmk4m-aGNeLXM-ocgHpMFsoQRF-aOt6iqtCwWhynnNmdUhbLWaiyyBoR_QE75WlELK6_Jp4A6hNJV-jaXPwP94bSNU8U4RekA6xY_aHhfGtIQh6ExjczBNwmGHGgPyX6BJ8kwWUigo7Xm3pf7E5nkj0AggUrSBCprxXB1A-_qXhLAfaSY9L79_AX2KNfkrGREaccQ";

const now = "2026-07-20T00:00:00.000Z";

const importedSeedVehicles: Vehicle[] = [
  { id: "RD-001", name: "Model 3", brand: "Tesla", category: "Electric", transmission: "Automatic", fuel: "Electric", seats: 5, specs: "Dual Motor AWD", price: 95, status: "Available", image: fallbackImage, location: "San Francisco Int'l Airport", createdAt: now, updatedAt: now },
  { id: "RD-002", name: "Mustang GT", brand: "Ford", category: "Luxury", transmission: "Manual", fuel: "Petrol", seats: 4, specs: "5.0L V8 Coyote", price: 120, status: "Available", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWyJTrakXOu2DJJ1ZdV2tOuHMpQ0EVHOLqexFJKauDND7bzhwYxgEhS8e1RRmP2duTqKEcb7sYtXlrZpaXNy3FRcAkfQiNgKOJEAT783OM9FhbALoi8MV31uRd0qD8XhbKOWuKTuEHQC3oQ96FDOZsy15TM7DXqr2S4Gy858PmOWtVXno1vxfTXEkgthhB1nD9wd0euChWtAut4oGRK9AWrlv3bhvXJMK1Oc93BxPhX1UsblxWxVYyoQ", location: "Los Angeles Downtown", createdAt: now, updatedAt: now },
  { id: "RD-003", name: "Camry", brand: "Toyota", category: "Sedan", transmission: "Automatic", fuel: "Petrol", seats: 5, specs: "Fuel Efficient Hybrid", price: 75, status: "Available", image: fallbackImage, location: "San Francisco Int'l Airport", createdAt: now, updatedAt: now },
  { id: "RD-004", name: "Civic", brand: "Honda", category: "Sedan", transmission: "Automatic", fuel: "Petrol", seats: 5, specs: "Compact and Reliable", price: 70, status: "Booked", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAldW-azMlKdSf-uXt2KV9EL2tZ6pMymDSkgmv7JoL8XjdhrQR0kl-Q1ZMvwuvRMiKVc5nVyYzKyweFvFjmRmFxIltuOgFum-jFWgxrByI25Wio0CaPR5KOaAlAmz1g3ixuvcKxHPtPlLwRGEOex_CLK8td7wqW8MVdvyCA518EqkQgdcACfL1fARAKLqslyXmbOJuCuhjPWUcIrQr_trz96M8wSVf-XU5YLOWdf2Z3oTvzx9Jfg0PaOg", location: "New York JFK", createdAt: now, updatedAt: now },
  { id: "RD-005", name: "Tahoe", brand: "Chevrolet", category: "SUV", transmission: "Automatic", fuel: "Petrol", seats: 7, specs: "Spacious Full-Size SUV", price: 140, status: "Available", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjv4t-I5oloUFJesd-iUV_fL9N5nUnQq3dinTJVCGPgOrrqAxRbGLBS9uonAD0A1m9kgKpCw8H7ylHSKOYsSnHKSSIGr0dziuVuH10vCI6om_12u2RUatdQ9EApPD3mXPwcJPNVZufDoD4QoZP31ouXbCVARhDReLz7j9u9tN3My0w5lgIj2KGW_i5hEAZlivSuQ5shvHD9w89rfepbISKM8kXvWPkEiT4JM-oLYMbROLY_WDUux42A", location: "Chicago O'Hare", createdAt: now, updatedAt: now },
  { id: "RD-006", name: "Wrangler", brand: "Jeep", category: "SUV", transmission: "Manual", fuel: "Petrol", seats: 5, specs: "Legendary 4x4 Offroad", price: 130, status: "Available", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjv4t-I5oloUFJesd-iUV_fL9N5nUnQq3dinTJVCGPgOrrqAxRbGLBS9uonAD0A1m9kgKpCw8H7ylHSKOYsSnHKSSIGr0dziuVuH10vCI6om_12u2RUatdQ9EApPD3mXPwcJPNVZufDoD4QoZP31ouXbCVARhDReLz7j9u9tN3My0w5lgIj2KGW_i5hEAZlivSuQ5shvHD9w89rfepbISKM8kXvWPkEiT4JM-oLYMbROLY_WDUux42A", location: "Denver Airport", createdAt: now, updatedAt: now },
  { id: "RD-007", name: "5 Series", brand: "BMW", category: "Luxury", transmission: "Automatic", fuel: "Premium", seats: 5, specs: "TwinPower Turbo Sedan", price: 180, status: "Maintenance", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAldW-azMlKdSf-uXt2KV9EL2tZ6pMymDSkgmv7JoL8XjdhrQR0kl-Q1ZMvwuvRMiKVc5nVyYzKyweFvFjmRmFxIltuOgFum-jFWgxrByI25Wio0CaPR5KOaAlAmz1g3ixuvcKxHPtPlLwRGEOex_CLK8td7wqW8MVdvyCA518EqkQgdcACfL1fARAKLqslyXmbOJuCuhjPWUcIrQr_trz96M8wSVf-XU5YLOWdf2Z3oTvzx9Jfg0PaOg", location: "Miami Airport", createdAt: now, updatedAt: now },
  { id: "RD-008", name: "C-Class", brand: "Mercedes-Benz", category: "Luxury", transmission: "Automatic", fuel: "Premium", seats: 5, specs: "Executive Luxury Comfort", price: 190, status: "Available", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAldW-azMlKdSf-uXt2KV9EL2tZ6pMymDSkgmv7JoL8XjdhrQR0kl-Q1ZMvwuvRMiKVc5nVyYzKyweFvFjmRmFxIltuOgFum-jFWgxrByI25Wio0CaPR5KOaAlAmz1g3ixuvcKxHPtPlLwRGEOex_CLK8td7wqW8MVdvyCA518EqkQgdcACfL1fARAKLqslyXmbOJuCuhjPWUcIrQr_trz96M8wSVf-XU5YLOWdf2Z3oTvzx9Jfg0PaOg", location: "Los Angeles Downtown", createdAt: now, updatedAt: now },
  { id: "RD-009", name: "Rogue", brand: "Nissan", category: "SUV", transmission: "Automatic", fuel: "Petrol", seats: 5, specs: "All-Wheel Drive Compact SUV", price: 90, status: "Booked", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjv4t-I5oloUFJesd-iUV_fL9N5nUnQq3dinTJVCGPgOrrqAxRbGLBS9uonAD0A1m9kgKpCw8H7ylHSKOYsSnHKSSIGr0dziuVuH10vCI6om_12u2RUatdQ9EApPD3mXPwcJPNVZufDoD4QoZP31ouXbCVARhDReLz7j9u9tN3My0w5lgIj2KGW_i5hEAZlivSuQ5shvHD9w89rfepbISKM8kXvWPkEiT4JM-oLYMbROLY_WDUux42A", location: "Seattle Airport", createdAt: now, updatedAt: now },
  { id: "RD-010", name: "Pacifica", brand: "Chrysler", category: "Van", transmission: "Automatic", fuel: "Petrol", seats: 8, specs: "Premium Family Minivan", price: 115, status: "Available", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjv4t-I5oloUFJesd-iUV_fL9N5nUnQq3dinTJVCGPgOrrqAxRbGLBS9uonAD0A1m9kgKpCw8H7ylHSKOYsSnHKSSIGr0dziuVuH10vCI6om_12u2RUatdQ9EApPD3mXPwcJPNVZufDoD4QoZP31ouXbCVARhDReLz7j9u9tN3My0w5lgIj2KGW_i5hEAZlivSuQ5shvHD9w89rfepbISKM8kXvWPkEiT4JM-oLYMbROLY_WDUux42A", location: "Orlando Airport", createdAt: now, updatedAt: now },
];

async function ensureVehiclesFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(vehiclesFile);
  } catch {
    await fs.writeFile(vehiclesFile, JSON.stringify(importedSeedVehicles, null, 2), "utf8");
  }
}

async function readVehicles() {
  await ensureVehiclesFile();
  const raw = await fs.readFile(vehiclesFile, "utf8");
  const vehicles = JSON.parse(raw) as Vehicle[];

  if (vehicles.length === 0) {
    await writeVehicles(importedSeedVehicles);
    return importedSeedVehicles;
  }

  return vehicles;
}

async function writeVehicles(vehicles: Vehicle[]) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(vehiclesFile, JSON.stringify(vehicles, null, 2), "utf8");
}

function makeVehicleId(vehicles: Vehicle[]) {
  const nextNumber = vehicles.length + 1;
  return `RD-${String(nextNumber).padStart(3, "0")}`;
}

function normalizeVehicle(input: Partial<Vehicle>, existing?: Vehicle): Vehicle {
  const timestamp = new Date().toISOString();
  const price = Number(input.price ?? existing?.price ?? 80);
  const seats = Number(input.seats ?? existing?.seats ?? 5);

  return {
    id: existing?.id || input.id || "",
    name: String(input.name ?? existing?.name ?? "New Vehicle").trim(),
    brand: String(input.brand ?? existing?.brand ?? "Rental-drive").trim(),
    category: (input.category ?? existing?.category ?? "Sedan") as VehicleCategory,
    transmission: (input.transmission ?? existing?.transmission ?? "Automatic") as VehicleTransmission,
    fuel: (input.fuel ?? existing?.fuel ?? "Petrol") as VehicleFuel,
    seats: Number.isFinite(seats) ? seats : 5,
    specs: String(input.specs ?? existing?.specs ?? "Comfort rental vehicle").trim(),
    price: Number.isFinite(price) ? price : 80,
    status: (input.status ?? existing?.status ?? "Available") as VehicleStatus,
    image: String(input.image ?? existing?.image ?? fallbackImage).trim() || fallbackImage,
    location: String(input.location ?? existing?.location ?? "San Francisco Int'l Airport").trim(),
    createdAt: existing?.createdAt || timestamp,
    updatedAt: timestamp,
  };
}

export async function listVehicles() {
  return readVehicles();
}

export async function listAvailableVehicles(location?: string) {
  const vehicles = await readVehicles();
  return vehicles.filter((vehicle) => {
    const matchesLocation = !location || vehicle.location.toLowerCase().includes(location.toLowerCase());
    return vehicle.status === "Available" && matchesLocation;
  });
}

export async function createVehicle(input: Partial<Vehicle>) {
  const vehicles = await readVehicles();
  const vehicle = normalizeVehicle(input);
  vehicle.id = makeVehicleId(vehicles);
  vehicles.unshift(vehicle);
  await writeVehicles(vehicles);
  return vehicle;
}

export async function updateVehicle(id: string, input: Partial<Vehicle>) {
  const vehicles = await readVehicles();
  const index = vehicles.findIndex((vehicle) => vehicle.id === id);
  if (index === -1) return null;

  vehicles[index] = normalizeVehicle(input, vehicles[index]);
  await writeVehicles(vehicles);
  return vehicles[index];
}

export async function deleteVehicle(id: string) {
  const vehicles = await readVehicles();
  const nextVehicles = vehicles.filter((vehicle) => vehicle.id !== id);
  if (nextVehicles.length === vehicles.length) return false;

  await writeVehicles(nextVehicles);
  return true;
}
