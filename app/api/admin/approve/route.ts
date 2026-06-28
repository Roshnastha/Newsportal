import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Admin approval is not supported without a database." },
    { status: 503 }
  );
}
