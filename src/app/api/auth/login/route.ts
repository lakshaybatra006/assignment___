import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_assignment_secret";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const result = await query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];

    if (!user || user.password_hash !== password) {
      return NextResponse.json({ error: "Invalid email or matching password combination." }, { status: 401 });
    }

    // Establish signed payload context wrapper
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: "24h" });

    const response = NextResponse.json({ message: "Login successful" });
    
    // Set secure HTTP-only session cookie wrapper
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day window metrics
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Login Endpoint Error:", error);
    return NextResponse.json({ error: "Internal validation failure." }, { status: 500 });
  }
}
