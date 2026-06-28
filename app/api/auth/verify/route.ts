import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { error: "Email verification is not supported without a database." },
    { status: 503 }
  );
}
