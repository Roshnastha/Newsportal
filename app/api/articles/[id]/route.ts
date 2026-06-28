import { NextRequest, NextResponse } from "next/server";
import { findArticleById } from "@/lib/newsdata";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const article = findArticleById(id);
  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function DELETE() {
  return NextResponse.json(
    { error: "Deleting articles is not supported without a database." },
    { status: 503 }
  );
}

export async function PATCH() {
  return NextResponse.json(
    { error: "Editing articles is not supported without a database." },
    { status: 503 }
  );
}
