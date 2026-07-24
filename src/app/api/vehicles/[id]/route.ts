import { NextRequest, NextResponse } from "next/server";
import { deleteVehicle, updateVehicle } from "@/lib/vehicleStore";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = await request.json();
  const vehicle = await updateVehicle(id, body);

  if (!vehicle) {
    return NextResponse.json({ message: "Vehicle not found." }, { status: 404 });
  }

  return NextResponse.json({ vehicle });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const wasDeleted = await deleteVehicle(id);

  if (!wasDeleted) {
    return NextResponse.json({ message: "Vehicle not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
