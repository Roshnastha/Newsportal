import { NextRequest, NextResponse } from "next/server";
import { SignJWT } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || "newshub-dev-secret-key-change-in-production"
);

const DEMO_ACCOUNTS = [
  {
    id: "publisher-001",
    email: "publisher@newshub.com",
    password: "publisher123",
    name: "Demo Publisher",
    role: "publisher" as const,
    status: "approved",
  },
  {
    id: "admin-001",
    email: "admin@newshub.com",
    password: "admin123",
    name: "Admin User",
    role: "admin" as const,
    status: "approved",
  },
  {
    id: "publisher-002",
    email: "admin@gmail.com",
    password: "admin123",
    name: "Publisher",
    role: "publisher" as const,
    status: "approved",
  },
];

export async function POST(req: NextRequest) {
  try {
    const { email, password, role } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const user = DEMO_ACCOUNTS.find(
      (a) => a.email === email && a.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (role === "publisher" && user.role !== "publisher") {
      return NextResponse.json(
        { error: "You do not have publisher access" },
        { status: 403 }
      );
    }

    if (role === "admin" && user.role !== "admin") {
      return NextResponse.json(
        { error: "You do not have admin access" },
        { status: 403 }
      );
    }

    const token = await new SignJWT({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      status: user.status,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(SECRET);

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        status: user.status,
      },
    });

    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
