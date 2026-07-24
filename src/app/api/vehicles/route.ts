import { NextRequest, NextResponse } from "next/server";
import { createVehicle, listVehicles } from "@/lib/vehicleStore";

export async function GET() {
  const vehicles = await listVehicles();
  return NextResponse.json({ vehicles });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const vehicle = await createVehicle(body);
    return NextResponse.json({ vehicle }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Unable to create vehicle." }, { status: 400 });
  }
}
