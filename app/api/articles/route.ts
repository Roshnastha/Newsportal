import { NextResponse } from "next/server";
import { hardcodedArticles } from "@/lib/newsdata";

export async function GET() {
  return NextResponse.json({ articles: hardcodedArticles });
}

export async function POST() {
  return NextResponse.json(
    { error: "Adding articles is not supported without a database." },
    { status: 503 }
  );
}
