import { NextRequest, NextResponse } from "next/server";
import { listAvailableVehicles } from "@/lib/vehicleStore";

export async function GET(request: NextRequest) {
  const location = request.nextUrl.searchParams.get("location") || undefined;
  const vehicles = await listAvailableVehicles(location);
  return NextResponse.json({ vehicles });
}
